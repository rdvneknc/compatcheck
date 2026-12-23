// Run 2026-12-22a: Canon PIXMA MG5570 / MG7570 / MX497, MAXIFY MB5170 / MB5470 (Windows 11 + macOS);
// CanoScan LiDE 120 / LiDE 220 (official macOS list, extra reports); SSL 2 / SSL 2+ (Windows 11, macOS, Linux);
// Universal Audio Volt 2 / Volt 276 (Windows 11 + macOS).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, canonMacCups, canonMacUnsupported } from './devices-2026-12-13b';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

const mg5570W11 = canonAsiaW11('PIXMA MG5570', 'MG5500 series MP Drivers Ver. 1.02', 'https://asia.canon/en/support/0100609501?model=PIXMA+MG5570', '2021-10');
const mg7570W11 = canonAsiaW11('PIXMA MG7570', 'MG7500 series MP Drivers Ver. 1.01', 'https://asia.canon/en/support/0100601101?model=PIXMA+MG7570', '2022-06');
const mx497W11 = canonAsiaW11('PIXMA MX497', 'MX490 series MP Drivers Ver. 1.02', 'https://asia.canon/en/support/0100652501?model=PIXMA+MX497', '2021-10');
const mb5170W11 = canonAsiaW11('MAXIFY MB5170', 'MB5170 MP Drivers Ver.1.05', 'https://asia.canon/en/support/0100733226?model=MAXIFY+MB5170', '2026-02');
const mb5470W11 = canonAsiaW11('MAXIFY MB5470', 'MB5470 MP Drivers Ver.1.05', 'https://asia.canon/en/support/0100735526?model=MAXIFY+MB5470', '2026-02');

// ---------------------------------------------------------------- CanoScan, macOS (Canon Asia macOS list)

const CANON_MAC_SRC = { label: 'Canon Asia: macOS compatibility list for inkjet printers / scanners', url: 'https://asia.canon/en/support/mac-os-compatibility-list-for-inkjet-printer-scanner/notice' };

const lide220Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Canon\'s macOS list says the CanoScan LiDE 220 is used on macOS 14 Sonoma, 15 Sequoia and 26 Tahoe by installing Canon\'s ICA scanner driver, after which it shows up in Image Capture and other scanning apps.',
    de: 'Laut Canons macOS-Liste nutzt man den CanoScan LiDE 220 unter macOS 14 Sonoma, 15 Sequoia und 26 Tahoe mit Canons ICA-Scannertreiber; danach erscheint er in „Digitale Bilder“ und anderen Scan-Apps.',
    fr: 'Selon la liste macOS de Canon, le CanoScan LiDE 220 s\'utilise sous macOS 14 Sonoma, 15 Sequoia et 26 Tahoe en installant le pilote de scanner ICA de Canon ; il apparaît ensuite dans Transfert d\'images et les autres applis de numérisation.',
    es: 'Según la lista de macOS de Canon, el CanoScan LiDE 220 se usa en macOS 14 Sonoma, 15 Sequoia y 26 Tahoe instalando el controlador de escáner ICA de Canon; después aparece en Captura de Imagen y otras apps de escaneo.',
    it: 'Secondo l\'elenco macOS di Canon, il CanoScan LiDE 220 si usa su macOS 14 Sonoma, 15 Sequoia e 26 Tahoe installando il driver scanner ICA di Canon; dopo compare in Acquisizione Immagine e nelle altre app di scansione.',
    ja: 'Canon の macOS 対応表では、CanoScan LiDE 220 は Canon の ICA スキャナードライバーを入れれば macOS 14 Sonoma・15 Sequoia・26 Tahoe で使え、イメージキャプチャなどのスキャンアプリから利用できます。',
    nl: 'Volgens Canons macOS-lijst gebruik je de CanoScan LiDE 220 op macOS 14 Sonoma, 15 Sequoia en 26 Tahoe met Canons ICA-scannerdriver; daarna verschijnt hij in Fotolader en andere scanapps.',
    pt: 'Segundo a lista de macOS da Canon, o CanoScan LiDE 220 funciona no macOS 14 Sonoma, 15 Sequoia e 26 Tahoe instalando o driver de scanner ICA da Canon; depois ele aparece na Captura de Imagem e em outros apps de digitalização.',
    tr: 'Canon\'un macOS listesine göre CanoScan LiDE 220, Canon\'un ICA tarayıcı sürücüsü kurularak macOS 14 Sonoma, 15 Sequoia ve 26 Tahoe\'da kullanılıyor; ardından Görüntü Yakalama ve diğer tarama uygulamalarında görünüyor.',
  },
  source: CANON_MAC_SRC,
};

const lide120Mac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'Canon\'s macOS compatibility list marks the CanoScan LiDE 120 as not supported on macOS 14 Sonoma, 15 Sequoia and 26 Tahoe.',
    de: 'Canons macOS-Kompatibilitätsliste führt den CanoScan LiDE 120 unter macOS 14 Sonoma, 15 Sequoia und 26 Tahoe als nicht unterstützt.',
    fr: 'La liste de compatibilité macOS de Canon indique que le CanoScan LiDE 120 n\'est pas pris en charge sous macOS 14 Sonoma, 15 Sequoia et 26 Tahoe.',
    es: 'La lista de compatibilidad con macOS de Canon marca el CanoScan LiDE 120 como no compatible con macOS 14 Sonoma, 15 Sequoia y 26 Tahoe.',
    it: 'L\'elenco di compatibilità macOS di Canon indica il CanoScan LiDE 120 come non supportato su macOS 14 Sonoma, 15 Sequoia e 26 Tahoe.',
    ja: 'Canon の macOS 対応表では、CanoScan LiDE 120 は macOS 14 Sonoma・15 Sequoia・26 Tahoe で非対応とされています。',
    nl: 'Canons macOS-compatibiliteitslijst noemt de CanoScan LiDE 120 niet ondersteund op macOS 14 Sonoma, 15 Sequoia en 26 Tahoe.',
    pt: 'A lista de compatibilidade com macOS da Canon marca o CanoScan LiDE 120 como não suportado no macOS 14 Sonoma, 15 Sequoia e 26 Tahoe.',
    tr: 'Canon\'un macOS uyumluluk listesi CanoScan LiDE 120\'yi macOS 14 Sonoma, 15 Sequoia ve 26 Tahoe\'da desteklenmiyor olarak gösteriyor.',
  },
  source: CANON_MAC_SRC,
};

/** Canon list: CUPS driver on macOS 14 only; "Not Supported" on macOS 15 and 26. */
const mx497Mac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: 'Canon\'s macOS list gives a CUPS printer driver for the PIXMA MX497 on macOS 14 Sonoma only and marks macOS 15 Sequoia and 26 Tahoe as not supported.',
    de: 'Canons macOS-Liste nennt für den PIXMA MX497 einen CUPS-Druckertreiber nur unter macOS 14 Sonoma und führt macOS 15 Sequoia und 26 Tahoe als nicht unterstützt.',
    fr: 'La liste macOS de Canon donne un pilote d\'impression CUPS pour la PIXMA MX497 uniquement sous macOS 14 Sonoma et indique macOS 15 Sequoia et 26 Tahoe comme non pris en charge.',
    es: 'La lista de macOS de Canon ofrece un controlador de impresora CUPS para la PIXMA MX497 solo en macOS 14 Sonoma y marca macOS 15 Sequoia y 26 Tahoe como no compatibles.',
    it: 'L\'elenco macOS di Canon prevede un driver di stampa CUPS per la PIXMA MX497 solo su macOS 14 Sonoma e indica macOS 15 Sequoia e 26 Tahoe come non supportati.',
    ja: 'Canon の macOS 対応表では、PIXMA MX497 の CUPS プリンタードライバーは macOS 14 Sonoma のみ対応で、macOS 15 Sequoia と 26 Tahoe は非対応です。',
    nl: 'Canons macOS-lijst geeft voor de PIXMA MX497 alleen op macOS 14 Sonoma een CUPS-printerdriver en noemt macOS 15 Sequoia en 26 Tahoe niet ondersteund.',
    pt: 'A lista de macOS da Canon oferece um driver de impressora CUPS para a PIXMA MX497 apenas no macOS 14 Sonoma e marca o macOS 15 Sequoia e o 26 Tahoe como não suportados.',
    tr: 'Canon\'un macOS listesi PIXMA MX497 için CUPS yazıcı sürücüsünü yalnızca macOS 14 Sonoma\'da sunuyor; macOS 15 Sequoia ve 26 Tahoe desteklenmiyor olarak işaretli.',
  },
  source: CANON_MAC_SRC,
};

// ---------------------------------------------------------------- Solid State Logic SSL 2 / SSL 2+ (SSL support: SSL 2 and 2+ compatibility)

const SSL_SRC = { label: 'Solid State Logic: SSL 2 and 2+ compatibility', url: 'https://support.solidstatelogic.com/hc/en-gb/articles/4408964173073-SSL-2-and-2-compatibility' };

function sslW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `SSL supports the ${model} on Windows 10 and newer (not on Windows on ARM); install SSL's ASIO/WDM driver from the SSL downloads page to use it.`,
      de: `SSL unterstützt das ${model} unter Windows 10 und neuer (nicht unter Windows auf ARM); zur Nutzung installiert man SSLs ASIO/WDM-Treiber von SSLs Download-Seite.`,
      fr: `SSL prend en charge la ${model} sous Windows 10 et versions ultérieures (pas sous Windows sur ARM) ; installez le pilote ASIO/WDM de SSL depuis sa page de téléchargements pour l'utiliser.`,
      es: `SSL da soporte a la ${model} en Windows 10 y posteriores (no en Windows sobre ARM); para usarla hay que instalar el controlador ASIO/WDM de SSL desde su página de descargas.`,
      it: `SSL supporta la ${model} su Windows 10 e successivi (non su Windows su ARM); per usarla installa il driver ASIO/WDM di SSL dalla pagina download di SSL.`,
      ja: `SSL は ${model} を Windows 10 以降でサポートしています（ARM 版 Windows は対象外）。SSL のダウンロードページから ASIO/WDM ドライバーをインストールして使います。`,
      nl: `SSL ondersteunt de ${model} op Windows 10 en nieuwer (niet op Windows op ARM); installeer SSL's ASIO/WDM-driver via de downloadpagina van SSL om hem te gebruiken.`,
      pt: `A SSL suporta a ${model} no Windows 10 e posteriores (não no Windows em ARM); para usá-la, instale o driver ASIO/WDM da SSL pela página de downloads da SSL.`,
      tr: `SSL, ${model} cihazını Windows 10 ve sonrasında destekliyor (ARM tabanlı Windows hariç); kullanmak için SSL'in indirme sayfasından ASIO/WDM sürücüsünü kur.`,
    },
    source: SSL_SRC,
  };
}

function sslMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `The ${model} is class compliant on the Mac, so it needs no driver; SSL supports it on the macOS versions Apple still maintains and has tested it on M1 to M4 Macs.`,
      de: `Das ${model} ist am Mac class-compliant und braucht keinen Treiber; SSL unterstützt es auf den macOS-Versionen, die Apple noch pflegt, und hat es auf Macs mit M1 bis M4 getestet.`,
      fr: `La ${model} est class compliant sur Mac et ne demande aucun pilote ; SSL la prend en charge sur les versions de macOS encore maintenues par Apple et l'a testée sur des Mac M1 à M4.`,
      es: `La ${model} es class compliant en Mac, así que no necesita controlador; SSL le da soporte en las versiones de macOS que Apple aún mantiene y la ha probado en Mac con M1 a M4.`,
      it: `La ${model} è class compliant su Mac e non richiede driver; SSL la supporta sulle versioni di macOS ancora mantenute da Apple e l'ha testata su Mac da M1 a M4.`,
      ja: `${model} は Mac ではクラスコンプライアントのためドライバー不要です。SSL は Apple がサポート中の macOS で対応としており、M1〜M4 搭載 Mac で動作を確認しています。`,
      nl: `De ${model} is op de Mac class compliant en heeft dus geen driver nodig; SSL ondersteunt hem op de macOS-versies die Apple nog onderhoudt en heeft hem getest op Macs met M1 tot en met M4.`,
      pt: `A ${model} é class compliant no Mac, então não precisa de driver; a SSL a suporta nas versões do macOS que a Apple ainda mantém e a testou em Macs com M1 a M4.`,
      tr: `${model}, Mac'te class compliant olduğu için sürücü gerektirmiyor; SSL, Apple'ın hâlâ desteklediği macOS sürümlerinde cihazı destekliyor ve M1–M4 işlemcili Mac'lerde test etmiş.`,
    },
    source: SSL_SRC,
  };
}

function sslLinux(model: string): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `SSL does not officially support Linux, but says basic audio input and output on the ${model} passed its tests on Ubuntu 18.04.3, 19.10 and 20.04 and on Fedora 32.`,
      de: `SSL unterstützt Linux nicht offiziell, gibt aber an, dass einfache Audio-Ein- und -Ausgabe am ${model} in seinen Tests unter Ubuntu 18.04.3, 19.10 und 20.04 sowie Fedora 32 funktionierte.`,
      fr: `SSL ne prend pas officiellement en charge Linux, mais indique que l'entrée et la sortie audio de base de la ${model} ont passé ses tests sous Ubuntu 18.04.3, 19.10 et 20.04 ainsi que Fedora 32.`,
      es: `SSL no da soporte oficial a Linux, pero indica que la entrada y salida de audio básicas de la ${model} superaron sus pruebas en Ubuntu 18.04.3, 19.10 y 20.04 y en Fedora 32.`,
      it: `SSL non supporta ufficialmente Linux, ma indica che l'ingresso e l'uscita audio di base della ${model} hanno superato i suoi test su Ubuntu 18.04.3, 19.10 e 20.04 e su Fedora 32.`,
      ja: `SSL は Linux を公式にはサポートしていませんが、${model} の基本的な音声入出力は Ubuntu 18.04.3・19.10・20.04 と Fedora 32 でのテストで問題なかったとしています。`,
      nl: `SSL ondersteunt Linux niet officieel, maar meldt dat eenvoudige audio-in- en -uitvoer op de ${model} in zijn tests op Ubuntu 18.04.3, 19.10 en 20.04 en op Fedora 32 werkte.`,
      pt: `A SSL não suporta oficialmente o Linux, mas diz que a entrada e saída de áudio básicas da ${model} passaram nos testes dela no Ubuntu 18.04.3, 19.10 e 20.04 e no Fedora 32.`,
      tr: `SSL, Linux'u resmî olarak desteklemiyor; ancak ${model} cihazının temel ses giriş ve çıkışının Ubuntu 18.04.3, 19.10, 20.04 ve Fedora 32'deki testlerinden geçtiğini belirtiyor.`,
    },
    source: SSL_SRC,
  };
}

// ---------------------------------------------------------------- Universal Audio Volt (UA support: Volt system requirements)

const VOLT_SRC = { label: 'Universal Audio: Volt system requirements', url: 'https://help.uaudio.com/hc/en-us/articles/4409494301204' };

export function voltW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `UA's Volt requirements list 64-bit Windows 10 and Windows 11 for interfaces like the ${model}, with ASIO recommended over WDM; Windows on ARM is not compatible.`,
      de: `UAs Volt-Anforderungen nennen für Interfaces wie das ${model} 64-Bit-Windows 10 und Windows 11, wobei ASIO statt WDM empfohlen wird; Windows auf ARM ist nicht kompatibel.`,
      fr: `Les exigences Volt d'UA citent Windows 10 et Windows 11 64 bits pour des interfaces comme la ${model}, avec ASIO recommandé plutôt que WDM ; Windows sur ARM n'est pas compatible.`,
      es: `Los requisitos de Volt de UA indican Windows 10 y Windows 11 de 64 bits para interfaces como la ${model}, con ASIO recomendado frente a WDM; Windows sobre ARM no es compatible.`,
      it: `I requisiti Volt di UA indicano Windows 10 e Windows 11 a 64 bit per interfacce come la ${model}, con ASIO consigliato rispetto a WDM; Windows su ARM non è compatibile.`,
      ja: `UA の Volt 動作環境では、${model} などのインターフェースは 64 ビット版 Windows 10 と Windows 11 に対応し、WDM より ASIO が推奨されています。ARM 版 Windows には非対応です。`,
      nl: `UA's Volt-vereisten noemen 64-bit Windows 10 en Windows 11 voor interfaces als de ${model}, waarbij ASIO wordt aanbevolen boven WDM; Windows op ARM is niet compatibel.`,
      pt: `Os requisitos da Volt da UA indicam Windows 10 e Windows 11 de 64 bits para interfaces como a ${model}, com ASIO recomendado em vez de WDM; o Windows em ARM não é compatível.`,
      tr: `UA'nın Volt gereksinimleri, ${model} gibi arayüzler için 64 bit Windows 10 ve Windows 11'i belirtiyor ve WDM yerine ASIO öneriyor; ARM tabanlı Windows uyumlu değil.`,
    },
    source: VOLT_SRC,
    reported: '2026-09',
  };
}

export function voltMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `UA's Volt requirements give macOS 11 Big Sur or later on Intel or Apple silicon Macs for interfaces like the ${model}.`,
      de: `UAs Volt-Anforderungen nennen für Interfaces wie das ${model} macOS 11 Big Sur oder neuer auf Macs mit Intel oder Apple Silicon.`,
      fr: `Les exigences Volt d'UA indiquent macOS 11 Big Sur ou ultérieur sur Mac Intel ou Apple silicon pour des interfaces comme la ${model}.`,
      es: `Los requisitos de Volt de UA indican macOS 11 Big Sur o posterior en Mac con Intel o Apple silicon para interfaces como la ${model}.`,
      it: `I requisiti Volt di UA indicano macOS 11 Big Sur o successivo su Mac Intel o Apple silicon per interfacce come la ${model}.`,
      ja: `UA の Volt 動作環境では、${model} などのインターフェースは Intel または Apple シリコン搭載 Mac の macOS 11 Big Sur 以降に対応しています。`,
      nl: `UA's Volt-vereisten noemen macOS 11 Big Sur of nieuwer op Macs met Intel of Apple silicon voor interfaces als de ${model}.`,
      pt: `Os requisitos da Volt da UA indicam macOS 11 Big Sur ou posterior em Macs Intel ou Apple silicon para interfaces como a ${model}.`,
      tr: `UA'nın Volt gereksinimleri, ${model} gibi arayüzler için Intel veya Apple Silicon işlemcili Mac'lerde macOS 11 Big Sur ve sonrasını belirtiyor.`,
    },
    source: VOLT_SRC,
    reported: '2026-09',
  };
}

// ---------------------------------------------------------------- Run

export const run20261222a: Device[] = [
  { slug: 'canon-pixma-mg5570', type: 'printers', brand: 'Canon', model: 'PIXMA MG5570', kind: INKJET_AIO, reports: [mg5570W11, canonMacUnsupported('PIXMA MG5570')] },
  { slug: 'canon-pixma-mg7570', type: 'printers', brand: 'Canon', model: 'PIXMA MG7570', kind: INKJET_AIO, reports: [mg7570W11, canonMacUnsupported('PIXMA MG7570')] },
  { slug: 'canon-pixma-mx497', type: 'printers', brand: 'Canon', model: 'PIXMA MX497', kind: INKJET_AIO, reports: [mx497W11, mx497Mac] },
  { slug: 'canon-maxify-mb5170', type: 'printers', brand: 'Canon', model: 'MAXIFY MB5170', kind: INKJET_AIO, reports: [mb5170W11, canonMacCups('MAXIFY MB5170')] },
  { slug: 'canon-maxify-mb5470', type: 'printers', brand: 'Canon', model: 'MAXIFY MB5470', kind: INKJET_AIO, reports: [mb5470W11, canonMacCups('MAXIFY MB5470')] },
  { slug: 'ssl-2', type: 'audio', brand: 'Solid State Logic', model: 'SSL 2', kind: AUDIO_KIND, reports: [sslW11('SSL 2'), sslMac('SSL 2'), sslLinux('SSL 2')] },
  { slug: 'ssl-2-plus', type: 'audio', brand: 'Solid State Logic', model: 'SSL 2+', kind: AUDIO_KIND, reports: [sslW11('SSL 2+'), sslMac('SSL 2+'), sslLinux('SSL 2+')] },
  { slug: 'universal-audio-volt-2', type: 'audio', brand: 'Universal Audio', model: 'Volt 2', kind: AUDIO_KIND, reports: [voltW11('Volt 2'), voltMac('Volt 2')] },
  { slug: 'universal-audio-volt-276', type: 'audio', brand: 'Universal Audio', model: 'Volt 276', kind: AUDIO_KIND, reports: [voltW11('Volt 276'), voltMac('Volt 276')] },
];

/** Canon's official macOS list, added next to the existing community reports. */
export const run20261222aExtra: Record<string, Report[]> = {
  'canon-canoscan-lide-220': [lide220Mac],
  'canon-canoscan-lide-120': [lide120Mac],
};
