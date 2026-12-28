// Run 2026-12-28a: Elgato capture devices (Game Capture HD, HD60 S, HD60 S+, HD60 Pro, Video Capture) from
// Elgato's system-requirement pages, Apple silicon page and Windows 10/11 statement; Windows 11 for the existing
// HD60 X; Native Instruments Audio 4 DJ / Audio 8 DJ / Traktor Audio 2 MK1 (NI Windows and macOS compatibility
// pages); macOS for Canon PIXMA MP560 / MP640 / MX870 / MP480 / MX860 / MG6220 / iP7250 / MG2540S / MG2522 and
// imageCLASS LBP6000 (Canon Australia driver lists).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { canonAuMacEnded } from './devices-2026-12-27b';

// ---------------------------------------------------------------- kinds

const CAPTURE_KIND: Localized<string> = { en: 'HDMI-to-USB capture device', de: 'HDMI-zu-USB-Capture-Gerät', fr: "Boîtier d'acquisition HDMI vers USB", es: 'Capturadora HDMI a USB', it: 'Dispositivo di acquisizione HDMI-USB', ja: 'HDMI-USB キャプチャーデバイス', nl: 'HDMI-naar-USB-capture-apparaat', pt: 'Dispositivo de captura HDMI para USB', tr: 'HDMI-USB yakalama cihazı' };
const PCIE_CAPTURE_KIND: Localized<string> = { en: 'PCIe capture card', de: 'PCIe-Capture-Karte', fr: "Carte d'acquisition PCIe", es: 'Capturadora PCIe', it: 'Scheda di acquisizione PCIe', ja: 'PCIe キャプチャーカード', nl: 'PCIe-capturekaart', pt: 'Placa de captura PCIe', tr: 'PCIe yakalama kartı' };
const ANALOG_CAPTURE_KIND: Localized<string> = { en: 'Analog video-to-USB capture device', de: 'Analog-Video-zu-USB-Capture-Gerät', fr: "Boîtier d'acquisition vidéo analogique vers USB", es: 'Capturadora de vídeo analógico a USB', it: 'Dispositivo di acquisizione video analogico-USB', ja: 'アナログ映像-USB キャプチャーデバイス', nl: 'Analoog-video-naar-USB-capture-apparaat', pt: 'Dispositivo de captura de vídeo analógico para USB', tr: 'Analog video-USB yakalama cihazı' };
const DJ_AUDIO_KIND: Localized<string> = { en: 'USB DJ audio interface', de: 'USB-DJ-Audiointerface', fr: 'Interface audio DJ USB', es: 'Interfaz de audio USB para DJ', it: 'Interfaccia audio DJ USB', ja: 'USB DJ オーディオインターフェース', nl: 'USB-DJ-audio-interface', pt: 'Interface de áudio USB para DJ', tr: 'USB DJ ses arayüzü' };

// ---------------------------------------------------------------- Elgato, Windows 11

const ELGATO_W11 = { label: 'Elgato: Elgato software and Windows 10 / Windows 11 support', url: 'https://help.elgato.com/hc/en-us/articles/34707689669009-Elgato-Software-and-Windows-10-and-Windows-11-Support' };

function elgatoW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Elgato's requirements for the ${model} name Windows 10 (64-bit), and Elgato states that its products that support Windows 10 also support Windows 11.`,
      de: `Elgatos Anforderungen für die ${model} nennen Windows 10 (64 Bit), und laut Elgato unterstützen Produkte, die Windows 10 unterstützen, auch Windows 11.`,
      fr: `Les exigences d'Elgato pour la ${model} citent Windows 10 (64 bits), et Elgato indique que ses produits compatibles Windows 10 le sont aussi avec Windows 11.`,
      es: `Los requisitos de Elgato para la ${model} indican Windows 10 (64 bits), y Elgato afirma que sus productos compatibles con Windows 10 también lo son con Windows 11.`,
      it: `I requisiti di Elgato per la ${model} indicano Windows 10 (64 bit), ed Elgato dichiara che i suoi prodotti compatibili con Windows 10 supportano anche Windows 11.`,
      ja: `Elgato の ${model} の動作環境は Windows 10（64ビット）で、Elgato は Windows 10 対応製品は Windows 11 にも対応すると明言しています。`,
      nl: `Elgato’s vereisten voor de ${model} noemen Windows 10 (64-bit), en volgens Elgato ondersteunen producten die Windows 10 ondersteunen ook Windows 11.`,
      pt: `Os requisitos da Elgato para a ${model} indicam Windows 10 (64 bits), e a Elgato afirma que os seus produtos compatíveis com Windows 10 também suportam o Windows 11.`,
      tr: `Elgato'nun ${model} gereksinimleri Windows 10 (64 bit) diyor; Elgato ayrıca Windows 10'u destekleyen ürünlerinin Windows 11'i de desteklediğini belirtiyor.`,
    },
    source: ELGATO_W11,
    reported: '2026-09',
  };
}

// ---------------------------------------------------------------- Elgato, macOS

const ELGATO_AS = { label: 'Elgato: Apple silicon compatibility', url: 'https://help.elgato.com/hc/en-us/articles/360052527791' };

function elgatoIntelOnlyMac(model: string, minMac: string, source: { label: string; url: string }, reported: string): Report {
  return {
    system: 'macos', status: 'partial',
    summary: {
      en: `Elgato supports the ${model} on Intel Macs (from ${minMac}) but lists it as not compatible with Apple silicon Macs, so it is of no use on current M-series Macs.`,
      de: `Elgato unterstützt die ${model} auf Intel-Macs (ab ${minMac}), führt sie aber als nicht kompatibel mit Apple-Silicon-Macs; auf aktuellen Macs mit M-Chip ist sie also nicht nutzbar.`,
      fr: `Elgato prend en charge la ${model} sur les Mac Intel (à partir de ${minMac}), mais la déclare incompatible avec les Mac Apple silicon : elle est donc inutilisable sur les Mac M récents.`,
      es: `Elgato da soporte a la ${model} en Mac con Intel (desde ${minMac}), pero la declara incompatible con los Mac con Apple silicon, así que no sirve en los Mac actuales con chip M.`,
      it: `Elgato supporta la ${model} sui Mac Intel (da ${minMac}), ma la indica come non compatibile con i Mac Apple silicon: sui Mac attuali con chip M non è utilizzabile.`,
      ja: `Elgato は ${model} を Intel Mac（${minMac} 以降）でサポートしていますが、Apple シリコン搭載 Mac には非対応としています。現行の M シリーズ Mac では使えません。`,
      nl: `Elgato ondersteunt de ${model} op Intel-Macs (vanaf ${minMac}), maar noemt hem niet compatibel met Macs met Apple silicon; op huidige M-Macs is hij dus niet bruikbaar.`,
      pt: `A Elgato suporta a ${model} em Macs Intel (a partir do ${minMac}), mas indica-a como incompatível com Macs com Apple silicon, por isso não serve nos Macs atuais com chip M.`,
      tr: `Elgato, ${model} cihazını Intel Mac'lerde (${minMac} ve sonrası) destekliyor ama Apple silicon Mac'lerle uyumsuz olarak listeliyor; yani güncel M serisi Mac'lerde kullanılamıyor.`,
    },
    source,
    reported,
  };
}

const hd60sPlusMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Elgato\'s specifications for the HD60 S+ name macOS 10.13 or later, and its Apple silicon page lists the HD60 S+ as compatible with M-series Macs.',
    de: 'Elgatos Spezifikationen für die HD60 S+ nennen macOS 10.13 oder neuer, und die Apple-Silicon-Seite führt die HD60 S+ als kompatibel mit Macs mit M-Chip.',
    fr: 'Les caractéristiques d\'Elgato pour la HD60 S+ citent macOS 10.13 ou ultérieur, et sa page Apple silicon la déclare compatible avec les Mac à puce M.',
    es: 'Las especificaciones de Elgato para la HD60 S+ indican macOS 10.13 o posterior, y su página sobre Apple silicon la declara compatible con los Mac con chip M.',
    it: 'Le specifiche di Elgato per la HD60 S+ indicano macOS 10.13 o successivo, e la pagina su Apple silicon la elenca come compatibile con i Mac con chip M.',
    ja: 'Elgato の HD60 S+ の仕様は macOS 10.13 以降で、Apple シリコンの対応ページでも M シリーズ Mac に対応と記載されています。',
    nl: 'Elgato’s specificaties voor de HD60 S+ noemen macOS 10.13 of nieuwer, en de Apple silicon-pagina noemt de HD60 S+ compatibel met M-Macs.',
    pt: 'As especificações da Elgato para a HD60 S+ indicam macOS 10.13 ou posterior, e a página sobre Apple silicon lista-a como compatível com Macs com chip M.',
    tr: 'Elgato\'nun HD60 S+ teknik özellikleri macOS 10.13 veya sonrasını belirtiyor; Apple silicon sayfası da HD60 S+\'yı M serisi Mac\'lerle uyumlu gösteriyor.',
  },
  source: { label: 'Elgato: Game Capture HD60 S+ technical specifications', url: 'https://help.elgato.com/hc/en-us/articles/360034170131' },
  reported: '2026-06',
};

const hd60ProMac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'Elgato says the HD60 Pro, an internal PCIe card for Windows desktops, does not work with a Mac in any way.',
    de: 'Laut Elgato funktioniert die HD60 Pro, eine interne PCIe-Karte für Windows-Desktop-PCs, in keiner Weise mit einem Mac.',
    fr: 'Selon Elgato, la HD60 Pro, une carte PCIe interne pour PC de bureau Windows, ne fonctionne d\'aucune manière avec un Mac.',
    es: 'Según Elgato, la HD60 Pro, una tarjeta PCIe interna para PC de sobremesa con Windows, no funciona de ninguna forma con un Mac.',
    it: 'Secondo Elgato la HD60 Pro, una scheda PCIe interna per PC desktop Windows, non funziona in alcun modo con un Mac.',
    ja: 'Elgato によると、Windows デスクトップ用の内蔵 PCIe カードである HD60 Pro は、Mac ではいかなる形でも動作しません。',
    nl: 'Volgens Elgato werkt de HD60 Pro, een interne PCIe-kaart voor Windows-desktops, op geen enkele manier met een Mac.',
    pt: 'Segundo a Elgato, a HD60 Pro, uma placa PCIe interna para PCs de secretária com Windows, não funciona de forma alguma com um Mac.',
    tr: 'Elgato\'ya göre Windows masaüstü bilgisayarlar için dahili bir PCIe kartı olan HD60 Pro, Mac ile hiçbir şekilde çalışmıyor.',
  },
  source: { label: 'Elgato: Game Capture HD60 Pro system requirements', url: 'https://help.elgato.com/hc/en-us/articles/360028243571-Elgato-Game-Capture-HD60-Pro-System-Requirements' },
};

const VIDEO_CAPTURE_SRC = { label: 'Elgato: Video Capture system requirements', url: 'https://help.elgato.com/hc/en-us/articles/360027959892-Elgato-Video-Capture-System-Requirements' };

const videoCaptureW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Elgato lists Windows 7 or later for Video Capture, so Windows 11 PCs with Intel or AMD processors are covered; it does not work on Snapdragon (Arm) PCs.',
    de: 'Elgato nennt für Video Capture Windows 7 oder neuer, Windows-11-PCs mit Intel- oder AMD-Prozessor sind also abgedeckt; auf Snapdragon-PCs (Arm) funktioniert es nicht.',
    fr: 'Elgato indique Windows 7 ou ultérieur pour Video Capture, ce qui couvre les PC Windows 11 à processeur Intel ou AMD ; il ne fonctionne pas sur les PC Snapdragon (Arm).',
    es: 'Elgato indica Windows 7 o posterior para Video Capture, así que cubre los PC con Windows 11 e Intel o AMD; no funciona en PC con Snapdragon (Arm).',
    it: 'Elgato indica Windows 7 o successivo per Video Capture, quindi i PC Windows 11 con processore Intel o AMD sono coperti; non funziona sui PC Snapdragon (Arm).',
    ja: 'Elgato は Video Capture の動作環境を Windows 7 以降としており、Intel／AMD 搭載の Windows 11 PC で使えます。Snapdragon（Arm）PC では動作しません。',
    nl: 'Elgato noemt Windows 7 of nieuwer voor Video Capture, dus Windows 11-pc’s met Intel- of AMD-processor vallen eronder; op Snapdragon-pc’s (Arm) werkt het niet.',
    pt: 'A Elgato indica Windows 7 ou posterior para o Video Capture, por isso PCs com Windows 11 e Intel ou AMD estão cobertos; não funciona em PCs Snapdragon (Arm).',
    tr: 'Elgato, Video Capture için Windows 7 veya sonrasını belirtiyor; yani Intel ya da AMD işlemcili Windows 11 bilgisayarlar kapsamda. Snapdragon (Arm) bilgisayarlarda çalışmıyor.',
  },
  source: VIDEO_CAPTURE_SRC,
  reported: '2026-12',
};

const videoCaptureMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Elgato supports Video Capture on Intel Macs and states that newer Macs with Apple silicon and recent macOS versions are supported as well.',
    de: 'Elgato unterstützt Video Capture auf Intel-Macs und gibt an, dass auch neuere Macs mit Apple Silicon und aktuelle macOS-Versionen unterstützt werden.',
    fr: 'Elgato prend en charge Video Capture sur les Mac Intel et précise que les Mac récents à puce Apple silicon et les versions récentes de macOS le sont aussi.',
    es: 'Elgato da soporte a Video Capture en Mac con Intel e indica que también admite los Mac más nuevos con Apple silicon y las versiones recientes de macOS.',
    it: 'Elgato supporta Video Capture sui Mac Intel e indica che sono supportati anche i Mac più recenti con Apple silicon e le versioni recenti di macOS.',
    ja: 'Elgato は Video Capture を Intel Mac でサポートしており、Apple シリコン搭載の新しい Mac と最近の macOS にも対応するとしています。',
    nl: 'Elgato ondersteunt Video Capture op Intel-Macs en meldt dat ook nieuwere Macs met Apple silicon en recente macOS-versies worden ondersteund.',
    pt: 'A Elgato suporta o Video Capture em Macs Intel e indica que os Macs mais novos com Apple silicon e as versões recentes do macOS também são suportados.',
    tr: 'Elgato, Video Capture\'ı Intel Mac\'lerde destekliyor ve Apple silicon işlemcili yeni Mac\'lerin ile güncel macOS sürümlerinin de desteklendiğini belirtiyor.',
  },
  source: VIDEO_CAPTURE_SRC,
  reported: '2026-12',
};

// ---------------------------------------------------------------- Native Instruments legacy DJ interfaces

const NI_WIN = { label: 'Native Instruments: compatibility of NI products on Windows', url: 'https://support.native-instruments.com/support/solutions/articles/69000879301-compatibility-of-native-instruments-products-on-windows' };
const NI_MAC = { label: 'Native Instruments: macOS compatibility', url: 'https://support.native-instruments.com/support/solutions/articles/69000879296-native-instruments-macos-compatibility' };

function niLegacyW11(model: string): Report {
  return {
    system: 'windows-11', status: 'broken',
    summary: {
      en: `Native Instruments lists the ${model} only up to Windows 10; for Windows 11 it says legacy hardware no longer sold in its shop is not officially supported.`,
      de: `Native Instruments führt das ${model} nur bis Windows 10; für Windows 11 heißt es, ältere Hardware, die nicht mehr im NI-Shop erhältlich ist, wird offiziell nicht unterstützt.`,
      fr: `Native Instruments ne liste l'${model} que jusqu'à Windows 10 ; pour Windows 11, le matériel ancien qui n'est plus vendu dans sa boutique n'est pas officiellement pris en charge.`,
      es: `Native Instruments solo incluye la ${model} hasta Windows 10; para Windows 11 indica que el hardware antiguo que ya no vende en su tienda no tiene soporte oficial.`,
      it: `Native Instruments elenca la ${model} solo fino a Windows 10; per Windows 11 precisa che l'hardware datato non più in vendita nel suo shop non è supportato ufficialmente.`,
      ja: `Native Instruments は ${model} を Windows 10 までしか記載しておらず、Windows 11 については「ストアで販売終了した旧製品は公式サポート外」としています。`,
      nl: `Native Instruments vermeldt de ${model} alleen tot en met Windows 10; voor Windows 11 staat er dat oudere hardware die niet meer in de NI-shop wordt verkocht officieel niet wordt ondersteund.`,
      pt: `A Native Instruments só lista a ${model} até ao Windows 10; para o Windows 11 diz que o hardware antigo que já não vende na sua loja não tem suporte oficial.`,
      tr: `Native Instruments, ${model} modelini yalnızca Windows 10'a kadar listeliyor; Windows 11 için mağazasında artık satılmayan eski donanımın resmî olarak desteklenmediğini söylüyor.`,
    },
    source: NI_WIN,
  };
}

function niLegacyMac(model: string): Report {
  return {
    system: 'macos', status: 'broken',
    summary: {
      en: `Native Instruments names the ${model} among legacy hardware whose operation ended with macOS 10.15 Catalina, and the same applies to later macOS versions.`,
      de: `Native Instruments nennt das ${model} unter der älteren Hardware, deren Betrieb mit macOS 10.15 Catalina endete; dasselbe gilt für spätere macOS-Versionen.`,
      fr: `Native Instruments cite l'${model} parmi le matériel ancien qui ne fonctionne plus depuis macOS 10.15 Catalina, et il en va de même pour les versions suivantes.`,
      es: `Native Instruments cita la ${model} entre el hardware antiguo que dejó de funcionar con macOS 10.15 Catalina, y lo mismo vale para las versiones posteriores.`,
      it: `Native Instruments cita la ${model} tra l'hardware datato che ha smesso di funzionare con macOS 10.15 Catalina, e lo stesso vale per le versioni successive.`,
      ja: `Native Instruments は ${model} を、macOS 10.15 Catalina で動作しなくなった旧ハードウェアに挙げており、それ以降の macOS も同様です。`,
      nl: `Native Instruments noemt de ${model} bij de oudere hardware die sinds macOS 10.15 Catalina niet meer werkt, en dat geldt ook voor latere macOS-versies.`,
      pt: `A Native Instruments inclui a ${model} no hardware antigo que deixou de funcionar com o macOS 10.15 Catalina, e o mesmo vale para as versões posteriores.`,
      tr: `Native Instruments, ${model} modelini macOS 10.15 Catalina ile çalışması sona eren eski donanımlar arasında sayıyor; aynısı sonraki macOS sürümleri için de geçerli.`,
    },
    source: NI_MAC,
  };
}

// ---------------------------------------------------------------- Canon Australia, macOS (current drivers)

const MG2500_URL = 'https://www.canon.com.au/printers/pixma-mg2560/support';

function mg2500Mac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Canon offers current Mac drivers for the MG2500 series that includes the ${model}: a CUPS printer driver (Ver. 16.92.0.0) and an ICA scanner driver (Ver. 5.0.1), both listed for macOS 27.`,
      de: `Canon bietet aktuelle Mac-Treiber für die MG2500-Serie, zu der der ${model} gehört: einen CUPS-Druckertreiber (Ver. 16.92.0.0) und einen ICA-Scannertreiber (Ver. 5.0.1), beide für macOS 27 gelistet.`,
      fr: `Canon propose des pilotes Mac à jour pour la série MG2500, dont fait partie la ${model} : un pilote d'impression CUPS (Ver. 16.92.0.0) et un pilote de numérisation ICA (Ver. 5.0.1), tous deux listés pour macOS 27.`,
      es: `Canon ofrece controladores de Mac actuales para la serie MG2500, a la que pertenece la ${model}: un controlador de impresora CUPS (Ver. 16.92.0.0) y un controlador de escáner ICA (Ver. 5.0.1), ambos para macOS 27.`,
      it: `Canon offre driver Mac aggiornati per la serie MG2500, di cui fa parte la ${model}: un driver di stampa CUPS (Ver. 16.92.0.0) e un driver di scansione ICA (Ver. 5.0.1), entrambi elencati per macOS 27.`,
      ja: `キヤノンは ${model} を含む MG2500 シリーズ向けに、現行の Mac 用 CUPS プリンタードライバー（Ver. 16.92.0.0）と ICA スキャナードライバー（Ver. 5.0.1）を提供しており、どちらも macOS 27 対応として掲載されています。`,
      nl: `Canon biedt actuele Mac-drivers voor de MG2500-serie, waartoe de ${model} behoort: een CUPS-printerdriver (Ver. 16.92.0.0) en een ICA-scannerdriver (Ver. 5.0.1), beide vermeld voor macOS 27.`,
      pt: `A Canon oferece drivers de Mac atuais para a série MG2500, à qual pertence a ${model}: um driver de impressora CUPS (Ver. 16.92.0.0) e um driver de scanner ICA (Ver. 5.0.1), ambos listados para o macOS 27.`,
      tr: `Canon, ${model} modelinin de dahil olduğu MG2500 serisi için güncel Mac sürücüleri sunuyor: CUPS yazıcı sürücüsü (Ver. 16.92.0.0) ve ICA tarayıcı sürücüsü (Ver. 5.0.1), ikisi de macOS 27 için listeleniyor.`,
    },
    source: { label: 'Canon Australia: PIXMA MG2560 (MG2500 series) drivers', url: MG2500_URL },
    reported: '2026-12',
  };
}

const ip7250Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Canon lists a current CUPS printer driver for the iP7200 series (Ver. 16.92.0.0, December 2026) for macOS 27, so the iP7250 has an official Canon driver on current macOS.',
    de: 'Canon führt einen aktuellen CUPS-Druckertreiber für die iP7200-Serie (Ver. 16.92.0.0, Dezember 2026) für macOS 27; der iP7250 hat also einen offiziellen Canon-Treiber für aktuelles macOS.',
    fr: 'Canon propose un pilote d\'impression CUPS à jour pour la série iP7200 (Ver. 16.92.0.0, décembre 2026) pour macOS 27 : l\'iP7250 dispose donc d\'un pilote Canon officiel sur macOS récent.',
    es: 'Canon ofrece un controlador de impresora CUPS actual para la serie iP7200 (Ver. 16.92.0.0, diciembre de 2026) para macOS 27, así que la iP7250 tiene controlador oficial de Canon en macOS actual.',
    it: 'Canon elenca un driver di stampa CUPS aggiornato per la serie iP7200 (Ver. 16.92.0.0, dicembre 2026) per macOS 27: la iP7250 ha quindi un driver Canon ufficiale su macOS attuale.',
    ja: 'キヤノンは iP7200 シリーズ用の現行 CUPS プリンタードライバー（Ver. 16.92.0.0、2026年12月）を macOS 27 向けに掲載しており、iP7250 は最新の macOS でも公式ドライバーで使えます。',
    nl: 'Canon vermeldt een actuele CUPS-printerdriver voor de iP7200-serie (Ver. 16.92.0.0, december 2026) voor macOS 27; de iP7250 heeft dus een officiële Canon-driver op actuele macOS.',
    pt: 'A Canon lista um driver de impressora CUPS atual para a série iP7200 (Ver. 16.92.0.0, dezembro de 2026) para o macOS 27, por isso a iP7250 tem driver oficial da Canon no macOS atual.',
    tr: 'Canon, iP7200 serisi için macOS 27\'ye yönelik güncel bir CUPS yazıcı sürücüsü (Ver. 16.92.0.0, Aralık 2026) listeliyor; yani iP7250 güncel macOS\'ta resmî Canon sürücüsüyle çalışıyor.',
  },
  source: { label: 'Canon Australia: PIXMA iP7260 (iP7200 series) drivers', url: 'https://www.canon.com.au/printers/pixma-ip7260/support' },
  reported: '2026-12',
};

const lbp6000Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Canon offers its CAPT printer driver and utilities for Mac (V10.0.10, December 2026) for the LBP6000, covering macOS 11 up to macOS 27.',
    de: 'Canon bietet für den LBP6000 den CAPT-Druckertreiber samt Dienstprogrammen für Mac (V10.0.10, Dezember 2026) an, der macOS 11 bis macOS 27 abdeckt.',
    fr: 'Canon propose pour la LBP6000 son pilote d\'impression CAPT et ses utilitaires pour Mac (V10.0.10, décembre 2026), qui couvrent macOS 11 à macOS 27.',
    es: 'Canon ofrece para la LBP6000 su controlador de impresora CAPT y utilidades para Mac (V10.0.10, diciembre de 2026), que cubre de macOS 11 a macOS 27.',
    it: 'Canon offre per la LBP6000 il driver di stampa CAPT e le utility per Mac (V10.0.10, dicembre 2026), che coprono da macOS 11 a macOS 27.',
    ja: 'キヤノンは LBP6000 用に Mac 向け CAPT プリンタードライバー＆ユーティリティ（V10.0.10、2026年12月）を提供しており、macOS 11 から macOS 27 までに対応しています。',
    nl: 'Canon biedt voor de LBP6000 de CAPT-printerdriver en hulpprogramma’s voor Mac (V10.0.10, december 2026), voor macOS 11 tot en met macOS 27.',
    pt: 'A Canon oferece para a LBP6000 o driver de impressora CAPT e utilitários para Mac (V10.0.10, dezembro de 2026), que cobre do macOS 11 ao macOS 27.',
    tr: 'Canon, LBP6000 için macOS 11\'den macOS 27\'ye kadar olan sürümleri kapsayan Mac CAPT yazıcı sürücüsü ve yardımcı programlarını (V10.0.10, Aralık 2026) sunuyor.',
  },
  source: { label: 'Canon Australia: LBP6000 drivers', url: 'https://www.canon.com.au/laser-printers/laser-shot-lbp6000/support' },
  reported: '2026-12',
};

// ---------------------------------------------------------------- Run

export const run20261228a: Device[] = [
  {
    slug: 'elgato-game-capture-hd', type: 'capture-cards', brand: 'Elgato', model: 'Game Capture HD', kind: CAPTURE_KIND,
    reports: [elgatoW11('Game Capture HD'), elgatoIntelOnlyMac('Game Capture HD', 'macOS 10.12', ELGATO_AS, '2026-07')],
  },
  {
    slug: 'elgato-game-capture-hd60-s', type: 'capture-cards', brand: 'Elgato', model: 'Game Capture HD60 S', kind: CAPTURE_KIND,
    reports: [elgatoW11('Game Capture HD60 S'), elgatoIntelOnlyMac('Game Capture HD60 S', 'macOS 10.12', { label: 'Elgato: Game Capture HD60 S system requirements', url: 'https://help.elgato.com/hc/en-us/articles/360028243351' }, '2026-06')],
  },
  {
    slug: 'elgato-game-capture-hd60-s-plus', type: 'capture-cards', brand: 'Elgato', model: 'Game Capture HD60 S+', kind: CAPTURE_KIND,
    reports: [elgatoW11('Game Capture HD60 S+'), hd60sPlusMac],
  },
  {
    slug: 'elgato-game-capture-hd60-pro', type: 'capture-cards', brand: 'Elgato', model: 'Game Capture HD60 Pro', kind: PCIE_CAPTURE_KIND,
    reports: [elgatoW11('Game Capture HD60 Pro'), hd60ProMac],
  },
  {
    slug: 'elgato-video-capture', type: 'capture-cards', brand: 'Elgato', model: 'Video Capture', kind: ANALOG_CAPTURE_KIND,
    reports: [videoCaptureW11, videoCaptureMac],
  },
  { slug: 'native-instruments-audio-4-dj', type: 'audio', brand: 'Native Instruments', model: 'Audio 4 DJ', kind: DJ_AUDIO_KIND, reports: [niLegacyW11('Audio 4 DJ'), niLegacyMac('Audio 4 DJ')] },
  { slug: 'native-instruments-audio-8-dj', type: 'audio', brand: 'Native Instruments', model: 'Audio 8 DJ', kind: DJ_AUDIO_KIND, reports: [niLegacyW11('Audio 8 DJ'), niLegacyMac('Audio 8 DJ')] },
  { slug: 'native-instruments-traktor-audio-2-mk1', type: 'audio', brand: 'Native Instruments', model: 'Traktor Audio 2 (MK1)', kind: AUDIO_KIND, reports: [niLegacyW11('Traktor Audio 2 MK1'), niLegacyMac('Traktor Audio 2 MK1')] },
];

export const run20261228aExtra: Record<string, Report[]> = {
  'elgato-game-capture-hd60-x': [elgatoW11('Game Capture HD60 X')],
  'canon-pixma-mp560': [canonAuMacEnded('PIXMA MP560', 'MP560 series', 'OS X 10.11', 'https://www.canon.com.au/printers/pixma-mp560/support')],
  'canon-pixma-mp640': [canonAuMacEnded('PIXMA MP640', 'MP640 series', 'OS X 10.11', 'https://www.canon.com.au/printers/pixma-mp640/support')],
  'canon-pixma-mx870': [canonAuMacEnded('PIXMA MX870', 'MX870 series', 'OS X 10.11', 'https://www.canon.com.au/printers/pixma-mx870/support')],
  'canon-pixma-mp480': [canonAuMacEnded('PIXMA MP480', 'MP480 series', 'OS X 10.10', 'https://www.canon.com.au/printers/pixma-mp480/support')],
  'canon-pixma-mx860': [canonAuMacEnded('PIXMA MX860', 'MX860 series', 'OS X 10.10', 'https://www.canon.com.au/printers/pixma-mx860/support')],
  'canon-pixma-mg6220': [canonAuMacEnded('PIXMA MG6220', 'MG6200 series', 'macOS 10.13', 'https://www.canon.com.au/printers/pixma-mg6250/support', 'PIXMA MG6250 (MG6200 series)')],
  'canon-pixma-ip7250': [ip7250Mac],
  'canon-pixma-mg2540s': [mg2500Mac('PIXMA MG2540S')],
  'canon-pixma-mg2522': [mg2500Mac('PIXMA MG2522')],
  'canon-imageclass-lbp6000': [lbp6000Mac],
};
