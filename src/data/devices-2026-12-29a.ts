// Run 2026-12-29a (depth run): new Brother HL-L2350DW / HL-L2390DW / MFC-L2750DW (Windows 11 + macOS Tahoe statements)
// and Logitech MX Brio (Logitech specifications). Extra reports for existing pages: Windows 11 for Brother HL-L2340D,
// HL-L2360D, HL-2140, MFC-7840W, MFC-7440N, DCP-J4110DW (Brother Windows 11 statements), Canon PIXMA MG3620
// (Canon Australia), Razer Kiyo Pro, Behringer UMC404HD / UMC204HD; macOS for Canon PIXMA MG8120, Pro9000 Mark II,
// MP240, MP470 (Canon Australia driver lists) and Logitech StreamCam.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND } from './devices-2026-12-13b';
import { LASER } from './devices-2026-12-15a';
import { LASER_AIO, brotherW11 } from './devices-2026-12-16b';
import { canonAuMacEnded } from './devices-2026-12-27b';

// ---------------------------------------------------------------- Brother, Windows 11

const BR_W11_US = 'https://support.brother.com/g/b/oscontents.aspx?c=us&lang=en&ossid=13';
const BR_W11_EU = 'https://support.brother.com/g/b/oscontents.aspx?c=eu_ot&lang=en&ossid=13';
const BR_W11_INK_US = 'https://support.brother.com/g/b/oscontents.aspx?c=us&lang=en&ossid=14';
const BR_TAHOE = 'https://support.brother.com/g/b/oscontents.aspx?c=us&lang=en&ossid=43';

/** Listed with footnote ※1 (USB connection issue fixed by Microsoft's December 2021 Windows 11 update). */
function brotherW11Usb(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Brother's Windows 11 support statement lists the ${model} with a driver download; a footnote warns that a USB connection may fail at first, which Microsoft's December 2021 Windows 11 update fixes.`,
      de: `Brothers Windows-11-Übersicht führt den ${model} mit Treiber-Download; eine Fußnote warnt, dass die USB-Verbindung anfangs fehlschlagen kann, was Microsofts Windows-11-Update vom Dezember 2021 behebt.`,
      fr: `La déclaration Windows 11 de Brother liste la ${model} avec un pilote à télécharger ; une note précise que la connexion USB peut d'abord échouer, problème corrigé par la mise à jour Windows 11 de Microsoft de décembre 2021.`,
      es: `La declaración de Brother sobre Windows 11 incluye la ${model} con descarga de controlador; una nota advierte que la conexión USB puede fallar al principio, algo que corrige la actualización de Windows 11 de Microsoft de diciembre de 2021.`,
      it: `La dichiarazione di Brother su Windows 11 elenca la ${model} con il driver da scaricare; una nota avverte che il collegamento USB può inizialmente non funzionare, problema risolto dall'aggiornamento di Windows 11 di Microsoft del dicembre 2021.`,
      ja: `Brother の Windows 11 対応状況ページには ${model} がドライバーのダウンロード付きで掲載されています。注記によると、USB 接続が最初はうまくいかない場合がありますが、Microsoft が 2021 年 12 月に配信した Windows 11 の更新で解決します。`,
      nl: `Brothers Windows 11-overzicht noemt de ${model} met een driverdownload; een voetnoot waarschuwt dat de USB-verbinding eerst kan mislukken, wat Microsofts Windows 11-update van december 2021 oplost.`,
      pt: `A declaração da Brother sobre o Windows 11 lista a ${model} com download de driver; uma nota avisa que a conexão USB pode falhar no início, o que a atualização do Windows 11 da Microsoft de dezembro de 2021 corrige.`,
      tr: `Brother'ın Windows 11 destek sayfası ${model} modelini sürücü indirmesiyle listeliyor; bir dipnot USB bağlantısının başta çalışmayabileceğini ve bunun Microsoft'un Aralık 2021 Windows 11 güncellemesiyle düzeldiğini belirtiyor.`,
    },
    source: { label: 'Brother: Windows 11 support statement', url: BR_W11_US },
  };
}

/** Model is missing from Brother's Windows 11 list, which says unlisted models will not get Windows 11 support. */
function brotherW11NotListed(model: string, url: string): Report {
  return {
    system: 'windows-11', status: 'broken',
    summary: {
      en: `The ${model} is not on Brother's Windows 11 support list, and Brother says models missing from it have no plans for Windows 11 support, so there is no Brother driver for Windows 11.`,
      de: `Der ${model} fehlt in Brothers Windows-11-Liste, und laut Brother ist für dort nicht aufgeführte Modelle keine Windows-11-Unterstützung geplant; einen Brother-Treiber für Windows 11 gibt es also nicht.`,
      fr: `La ${model} ne figure pas dans la liste Windows 11 de Brother, qui précise qu'aucune prise en charge de Windows 11 n'est prévue pour les modèles absents : il n'y a donc pas de pilote Brother pour Windows 11.`,
      es: `La ${model} no está en la lista de Windows 11 de Brother, y Brother indica que no hay planes de dar soporte a Windows 11 para los modelos que faltan, así que no existe controlador de Brother para Windows 11.`,
      it: `La ${model} non compare nell'elenco Windows 11 di Brother, che dichiara di non prevedere il supporto a Windows 11 per i modelli assenti: non esiste quindi un driver Brother per Windows 11.`,
      ja: `${model} は Brother の Windows 11 対応機種一覧に載っていません。Brother は一覧にない機種の Windows 11 対応予定はないとしているため、Windows 11 用の Brother 製ドライバーはありません。`,
      nl: `De ${model} staat niet op Brothers Windows 11-lijst, en volgens Brother is er voor ontbrekende modellen geen Windows 11-ondersteuning gepland; er is dus geen Brother-driver voor Windows 11.`,
      pt: `A ${model} não está na lista de Windows 11 da Brother, que diz não haver planos de suporte ao Windows 11 para os modelos ausentes; portanto, não há driver da Brother para o Windows 11.`,
      tr: `${model}, Brother'ın Windows 11 destek listesinde yok ve Brother listede olmayan modeller için Windows 11 desteği planlanmadığını söylüyor; yani Windows 11 için Brother sürücüsü yok.`,
    },
    source: { label: 'Brother: Windows 11 support statement', url },
  };
}

function brotherTahoeListed(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Brother's macOS Tahoe 26 support statement lists the ${model}; Brother recommends printing and scanning through AirPrint and offers its own driver download for machines without AirPrint.`,
      de: `Brothers Übersicht zu macOS Tahoe 26 führt den ${model}; Brother empfiehlt Drucken und Scannen über AirPrint und bietet für Geräte ohne AirPrint einen eigenen Treiber-Download an.`,
      fr: `La déclaration de Brother pour macOS Tahoe 26 liste la ${model} ; Brother recommande d'imprimer et de numériser via AirPrint et propose son propre pilote pour les appareils sans AirPrint.`,
      es: `La declaración de Brother sobre macOS Tahoe 26 incluye la ${model}; Brother recomienda imprimir y escanear mediante AirPrint y ofrece su propio controlador para equipos sin AirPrint.`,
      it: `La dichiarazione di Brother per macOS Tahoe 26 elenca la ${model}; Brother consiglia di stampare e scansionare tramite AirPrint e offre un proprio driver per i dispositivi senza AirPrint.`,
      ja: `Brother の macOS Tahoe 26 対応状況ページには ${model} が掲載されています。Brother は印刷・スキャンに AirPrint の使用を推奨しており、AirPrint 非対応機向けには独自のドライバーも用意しています。`,
      nl: `Brothers overzicht voor macOS Tahoe 26 noemt de ${model}; Brother raadt aan via AirPrint te printen en te scannen en biedt een eigen driver voor apparaten zonder AirPrint.`,
      pt: `A declaração da Brother sobre o macOS Tahoe 26 lista a ${model}; a Brother recomenda imprimir e digitalizar pelo AirPrint e oferece driver próprio para aparelhos sem AirPrint.`,
      tr: `Brother'ın macOS Tahoe 26 destek sayfası ${model} modelini listeliyor; Brother yazdırma ve tarama için AirPrint'i öneriyor, AirPrint'i olmayan cihazlar için de kendi sürücüsünü sunuyor.`,
    },
    source: { label: 'Brother: macOS Tahoe 26 support statement', url: BR_TAHOE },
  };
}

// ---------------------------------------------------------------- Canon Australia, Windows 11

function canonAuW11(model: string, driver: string, url: string, page: string, reported: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Canon Australia's driver page for the ${page} lists ${driver} for Windows 11, so install that package from Canon's support site.`,
      de: `Canon Australiens Treiberseite für den ${page} führt ${driver} für Windows 11; installiere dieses Paket von Canons Support-Website.`,
      fr: `La page de pilotes de Canon Australie pour la ${page} propose ${driver} pour Windows 11 : installez ce paquet depuis le site d'assistance Canon.`,
      es: `La página de controladores de Canon Australia para la ${page} ofrece ${driver} para Windows 11; instala ese paquete desde el sitio de soporte de Canon.`,
      it: `La pagina driver di Canon Australia per la ${page} offre ${driver} per Windows 11: installa quel pacchetto dal sito di supporto Canon.`,
      ja: `キヤノン オーストラリアの ${page} ドライバーページには Windows 11 向けに ${driver} が掲載されています。キヤノンのサポートサイトからインストールしてください。`,
      nl: `De driverpagina van Canon Australië voor de ${page} biedt ${driver} voor Windows 11; installeer dat pakket via Canons supportsite.`,
      pt: `A página de drivers da Canon Austrália para a ${page} oferece ${driver} para Windows 11; instale esse pacote pelo site de suporte da Canon.`,
      tr: `Canon Avustralya'nın ${page} sürücü sayfası Windows 11 için ${driver} sunuyor; bu paketi Canon'un destek sitesinden kur.`,
    },
    source: { label: `Canon Australia: ${page} drivers`, url },
    reported,
  };
}

const AU = 'https://www.canon.com.au/printers/';

// ---------------------------------------------------------------- Behringer U-Phoria, Windows

export function behringerWin(model: string, url: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Behringer's ${model} page offers its USB audio driver v5.72.0 for Windows and lists "Windows XP or higher" as supported; Windows 11 is not named separately.`,
      de: `Behringers Seite zum ${model} bietet den USB-Audiotreiber v5.72.0 für Windows an und nennt „Windows XP oder höher“ als unterstützt; Windows 11 wird nicht eigens erwähnt.`,
      fr: `La page Behringer de l'${model} propose le pilote USB audio v5.72.0 pour Windows et indique « Windows XP ou supérieur » ; Windows 11 n'est pas cité nommément.`,
      es: `La página de Behringer de la ${model} ofrece el controlador USB audio v5.72.0 para Windows e indica «Windows XP o superior»; Windows 11 no se nombra por separado.`,
      it: `La pagina Behringer della ${model} offre il driver USB audio v5.72.0 per Windows e indica «Windows XP o superiore»; Windows 11 non è citato espressamente.`,
      ja: `Behringer の ${model} ページでは Windows 用 USB オーディオドライバー v5.72.0 が提供され、対応 OS は「Windows XP 以降」とされています。Windows 11 は個別には明記されていません。`,
      nl: `Behringers pagina van de ${model} biedt USB-audiodriver v5.72.0 voor Windows en noemt "Windows XP of hoger" als ondersteund; Windows 11 wordt niet apart genoemd.`,
      pt: `A página da Behringer da ${model} oferece o driver USB audio v5.72.0 para Windows e indica "Windows XP ou superior"; o Windows 11 não é citado separadamente.`,
      tr: `Behringer'in ${model} sayfası Windows için USB ses sürücüsü v5.72.0 sunuyor ve "Windows XP veya üstü"nü destekli gösteriyor; Windows 11 ayrıca adıyla anılmıyor.`,
    },
    source: { label: `Behringer: ${model} product page`, url },
  };
}

// ---------------------------------------------------------------- Webcams

const kiyoProW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Razer lists "Windows 8 (or higher)" with a free USB port as the Kiyo Pro\'s requirement, which covers Windows 11; Razer Synapse is used for its settings.',
    de: 'Razer nennt als Voraussetzung für die Kiyo Pro „Windows 8 (oder höher)“ und einen freien USB-Anschluss, was Windows 11 einschließt; für die Einstellungen dient Razer Synapse.',
    fr: 'Razer indique « Windows 8 (ou supérieur) » et un port USB libre comme configuration requise pour la Kiyo Pro, ce qui couvre Windows 11 ; les réglages passent par Razer Synapse.',
    es: 'Razer indica «Windows 8 (o superior)» y un puerto USB libre como requisito de la Kiyo Pro, lo que incluye Windows 11; los ajustes se hacen con Razer Synapse.',
    it: 'Razer indica «Windows 8 (o superiore)» e una porta USB libera come requisiti della Kiyo Pro, il che include Windows 11; le impostazioni si gestiscono con Razer Synapse.',
    ja: 'Razer は Kiyo Pro の動作環境を「Windows 8 以降」と空き USB ポートとしており、Windows 11 も含まれます。設定は Razer Synapse で行います。',
    nl: 'Razer noemt "Windows 8 (of hoger)" en een vrije USB-poort als vereiste voor de Kiyo Pro, wat Windows 11 omvat; de instellingen lopen via Razer Synapse.',
    pt: 'A Razer indica "Windows 8 (ou superior)" e uma porta USB livre como requisito da Kiyo Pro, o que inclui o Windows 11; os ajustes são feitos no Razer Synapse.',
    tr: 'Razer, Kiyo Pro için gereksinim olarak "Windows 8 (veya üstü)" ve boş bir USB bağlantı noktası gösteriyor; bu Windows 11\'i de kapsıyor. Ayarlar Razer Synapse ile yapılıyor.',
  },
  source: { label: 'Razer: Kiyo Pro product page (tech specs)', url: 'https://www2.razer.com/eu-en/gaming-broadcaster/razer-kiyo-pro' },
};

const streamCamMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Logitech's StreamCam specification sheet lists macOS 10.14 or later as supported, alongside Windows 10 or later.",
    de: 'Logitechs Datenblatt zur StreamCam nennt macOS 10.14 oder neuer als unterstützt, neben Windows 10 oder neuer.',
    fr: 'La fiche technique de la StreamCam de Logitech indique la prise en charge de macOS 10.14 ou ultérieur, ainsi que de Windows 10 ou ultérieur.',
    es: 'La hoja de especificaciones de la StreamCam de Logitech indica compatibilidad con macOS 10.14 o posterior, además de Windows 10 o posterior.',
    it: 'La scheda tecnica della StreamCam di Logitech indica come supportati macOS 10.14 o successivi, oltre a Windows 10 o successivi.',
    ja: 'Logitech の StreamCam 仕様書では、Windows 10 以降に加えて macOS 10.14 以降が対応 OS とされています。',
    nl: 'Logitechs specificatieblad van de StreamCam noemt macOS 10.14 of nieuwer als ondersteund, naast Windows 10 of nieuwer.',
    pt: 'A ficha técnica da StreamCam da Logitech indica suporte ao macOS 10.14 ou posterior, além do Windows 10 ou posterior.',
    tr: "Logitech'in StreamCam teknik özellik belgesi Windows 10 ve sonrasının yanında macOS 10.14 ve sonrasını da destekli gösteriyor.",
  },
  source: { label: 'Logitech: StreamCam specifications (PDF)', url: 'https://www.logitech.com/content/dam/logitech/en_us/products/webcams/streamcam/streamcam-specifications.pdf' },
};

const MX_BRIO_SPEC = { label: 'Logitech: MX Brio specifications', url: 'https://support.logi.com/hc/en-us/articles/18849231040023-Specification-MX-BRIO' };

const mxBrioW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Logitech lists Windows 10 or later for the MX Brio, and its support article says no extra driver is needed (only Windows 7 needs one); plug it into a USB-C port with USB 3.0.',
    de: 'Logitech nennt für die MX Brio Windows 10 oder neuer, und laut Support-Artikel ist kein zusätzlicher Treiber nötig (nur Windows 7 braucht einen); angeschlossen wird sie an einen USB-C-Anschluss mit USB 3.0.',
    fr: "Logitech indique Windows 10 ou ultérieur pour la MX Brio, et son article d'assistance précise qu'aucun pilote supplémentaire n'est nécessaire (seul Windows 7 en demande un) ; branchez-la sur un port USB-C en USB 3.0.",
    es: 'Logitech indica Windows 10 o posterior para la MX Brio, y su artículo de soporte dice que no hace falta ningún controlador adicional (solo Windows 7 lo necesita); conéctala a un puerto USB-C con USB 3.0.',
    it: "Logitech indica Windows 10 o successivi per la MX Brio, e il suo articolo di supporto dice che non serve alcun driver aggiuntivo (solo Windows 7 ne richiede uno); collegala a una porta USB-C con USB 3.0.",
    ja: 'Logitech は MX Brio の対応 OS を Windows 10 以降としており、サポート記事によると追加ドライバーは不要です（必要なのは Windows 7 のみ）。USB 3.0 対応の USB-C ポートに接続します。',
    nl: 'Logitech noemt Windows 10 of nieuwer voor de MX Brio, en volgens het supportartikel is geen extra driver nodig (alleen Windows 7 heeft er een nodig); sluit hem aan op een USB-C-poort met USB 3.0.',
    pt: 'A Logitech indica Windows 10 ou posterior para a MX Brio, e o artigo de suporte diz que não é preciso driver adicional (só o Windows 7 precisa); conecte-a a uma porta USB-C com USB 3.0.',
    tr: "Logitech MX Brio için Windows 10 ve sonrasını gösteriyor; destek makalesine göre ek sürücü gerekmiyor (yalnızca Windows 7'de gerekiyor). Kamerayı USB 3.0 destekli bir USB-C bağlantı noktasına tak.",
  },
  source: { label: 'Logitech: Do I need a driver to use MX Brio?', url: 'https://support.logi.com/hc/en-us/articles/20712899413783-Do-I-need-a-driver-to-use-MX-Brio' },
};

const mxBrioMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Logitech's MX Brio specifications list macOS 10.15 or later as supported, with Logi Options+ or G HUB for the camera settings.",
    de: 'Logitechs Spezifikationen zur MX Brio nennen macOS 10.15 oder neuer als unterstützt; die Kameraeinstellungen laufen über Logi Options+ oder G HUB.',
    fr: 'Les caractéristiques de la MX Brio de Logitech indiquent la prise en charge de macOS 10.15 ou ultérieur, avec Logi Options+ ou G HUB pour les réglages de la caméra.',
    es: 'Las especificaciones de la MX Brio de Logitech indican compatibilidad con macOS 10.15 o posterior, con Logi Options+ o G HUB para los ajustes de la cámara.',
    it: 'Le specifiche della MX Brio di Logitech indicano come supportato macOS 10.15 o successivi, con Logi Options+ o G HUB per le impostazioni della webcam.',
    ja: 'Logitech の MX Brio 仕様では macOS 10.15 以降が対応 OS とされ、カメラの設定には Logi Options+ または G HUB を使います。',
    nl: 'Logitechs specificaties van de MX Brio noemen macOS 10.15 of nieuwer als ondersteund, met Logi Options+ of G HUB voor de camera-instellingen.',
    pt: 'As especificações da MX Brio da Logitech indicam suporte ao macOS 10.15 ou posterior, com Logi Options+ ou G HUB para os ajustes da câmera.',
    tr: "Logitech'in MX Brio teknik özellikleri macOS 10.15 ve sonrasını destekli gösteriyor; kamera ayarları Logi Options+ veya G HUB ile yapılıyor.",
  },
  source: MX_BRIO_SPEC,
};

const mxBrioLinux: Report = {
  system: 'linux', status: 'works',
  summary: {
    en: "Logitech's specifications list Linux with basic webcam support through the standard USB Video Class (UVC) driver; Logitech's own software is not available there.",
    de: 'Logitechs Spezifikationen nennen Linux mit grundlegender Webcam-Unterstützung über den Standardtreiber USB Video Class (UVC); Logitechs eigene Software gibt es dort nicht.',
    fr: 'Les caractéristiques de Logitech mentionnent Linux avec une prise en charge de base de la webcam via le pilote standard USB Video Class (UVC) ; le logiciel de Logitech n\'y est pas disponible.',
    es: 'Las especificaciones de Logitech mencionan Linux con soporte básico de webcam mediante el controlador estándar USB Video Class (UVC); el software de Logitech no está disponible allí.',
    it: 'Le specifiche di Logitech citano Linux con supporto di base della webcam tramite il driver standard USB Video Class (UVC); il software di Logitech lì non è disponibile.',
    ja: 'Logitech の仕様では、Linux は標準の USB Video Class（UVC）ドライバーによる基本的なウェブカメラ機能のみ対応とされ、Logitech 製ソフトウェアは使えません。',
    nl: 'Logitechs specificaties noemen Linux met basale webcamondersteuning via de standaarddriver USB Video Class (UVC); Logitechs eigen software is daar niet beschikbaar.',
    pt: 'As especificações da Logitech citam o Linux com suporte básico de webcam pelo driver padrão USB Video Class (UVC); o software da Logitech não está disponível nele.',
    tr: "Logitech'in teknik özellikleri Linux'u standart USB Video Class (UVC) sürücüsüyle temel web kamerası desteğiyle listeliyor; Logitech'in kendi yazılımı orada yok.",
  },
  source: MX_BRIO_SPEC,
};

// ---------------------------------------------------------------- Run

export const run20261229a: Device[] = [
  { slug: 'brother-hl-l2350dw', type: 'printers', brand: 'Brother', model: 'HL-L2350DW', kind: LASER, reports: [brotherW11Usb('HL-L2350DW'), brotherTahoeListed('HL-L2350DW')] },
  { slug: 'brother-hl-l2390dw', type: 'printers', brand: 'Brother', model: 'HL-L2390DW', kind: LASER_AIO, reports: [brotherW11Usb('HL-L2390DW'), brotherTahoeListed('HL-L2390DW')] },
  { slug: 'brother-mfc-l2750dw', type: 'printers', brand: 'Brother', model: 'MFC-L2750DW', kind: LASER_AIO, reports: [brotherW11Usb('MFC-L2750DW'), brotherTahoeListed('MFC-L2750DW')] },
  { slug: 'logitech-mx-brio', type: 'webcams', brand: 'Logitech', model: 'MX Brio', kind: WEBCAM_KIND, reports: [mxBrioW11, mxBrioMac, mxBrioLinux] },
];

export const run20261229aExtra: Record<string, Report[]> = {
  // Brother, Windows 11
  'brother-hl-l2340d': [brotherW11('HL-L2340DW', BR_W11_US)],
  'brother-hl-l2360d': [brotherW11('HL-L2360DN', BR_W11_EU)],
  'brother-hl-2140': [brotherW11NotListed('HL-2140', BR_W11_EU)],
  'brother-mfc-7840w': [brotherW11NotListed('MFC-7840W', BR_W11_EU)],
  'brother-mfc-7440n': [brotherW11NotListed('MFC-7440N', BR_W11_EU)],
  'brother-dcp-j4110dw': [brotherW11NotListed('DCP-J4110DW', BR_W11_INK_US)],
  // Canon, Windows 11 / macOS (Canon Australia)
  'canon-pixma-mg3620': [canonAuW11('PIXMA MG3620', 'MG3600 series MP Drivers Ver. 1.04', AU + 'pixma-mg3660/support', 'PIXMA MG3660 (MG3600 series)', '2026-09')],
  'canon-pixma-mg8120': [canonAuMacEnded('PIXMA MG8120', 'MG8100 series', 'macOS 10.12', AU + 'pixma-mg8150/support', 'PIXMA MG8150 (MG8100 series)')],
  'canon-pixma-pro9000-mark-ii': [canonAuMacEnded('PIXMA Pro9000 Mark II', 'Pro9000 Mark II series', 'macOS 10.13', AU + 'pixma-pro9000-mark-ii/support')],
  'canon-pixma-mp240': [canonAuMacEnded('PIXMA MP240', 'MP240 series', 'OS X 10.9', AU + 'pixma-mp240/support')],
  'canon-pixma-mp470': [canonAuMacEnded('PIXMA MP470', 'MP470 series', 'OS X 10.9', AU + 'pixma-mp470/support')],
  // Webcams / audio
  'razer-kiyo-pro': [kiyoProW11],
  'logitech-streamcam': [streamCamMac],
  'behringer-umc404hd': [behringerWin('UMC404HD', 'https://www.behringer.com/en/products/0805-AAT')],
  'behringer-umc204hd': [behringerWin('UMC204HD', 'https://www.behringer.com/en/products/0805-AAS')],
};
