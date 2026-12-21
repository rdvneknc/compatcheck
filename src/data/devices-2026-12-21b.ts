// Run 2026-12-21b: Canon PIXMA TS8070 / TS8170 / TS8270 / MG5770 / MG7770 / E3370 / E4270 / TR8570 (Windows 11 + macOS);
// Behringer U-Phoria UMC404HD / UMC204HD (macOS); Focusrite Scarlett 18i8 3rd Gen / Scarlett 6i6 2nd Gen (Windows 11 + macOS);
// Elgato Game Capture HD60 X / 4K X (macOS).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND, canonMacUnsupported } from './devices-2026-12-13b';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint, scarlettRangeMac, scarlettRangeW11 } from './devices-2026-12-19a';
import { behringerMac } from './devices-2026-12-21a';

const CAPTURE_KIND: Localized<string> = { en: 'HDMI-to-USB capture device', de: 'HDMI-zu-USB-Capture-Gerät', fr: "Boîtier d'acquisition HDMI vers USB", es: 'Capturadora HDMI a USB', it: 'Dispositivo di acquisizione HDMI-USB', ja: 'HDMI-USB キャプチャーデバイス', nl: 'HDMI-naar-USB-capture-apparaat', pt: 'Dispositivo de captura HDMI para USB', tr: 'HDMI-USB yakalama cihazı' };

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages, all updated 26-Feb-2026)

const ts8070W11 = canonAsiaW11('PIXMA TS8070', 'TS8070 MP Drivers Ver.1.03', 'https://asia.canon/en/support/0100770616?model=PIXMA+TS8070', '2026-02');
const ts8170W11 = canonAsiaW11('PIXMA TS8170', 'TS8170 MP Drivers Ver.1.03', 'https://asia.canon/en/support/0100881815?model=PIXMA+TS8170', '2026-02');
const ts8270W11 = canonAsiaW11('PIXMA TS8270', 'TS8270 MP Drivers Ver.1.05', 'https://asia.canon/en/support/0100963415?model=PIXMA+TS8270', '2026-02');
const mg5770W11 = canonAsiaW11('PIXMA MG5770', 'MG5770 MP Drivers Ver. 1.02', 'https://asia.canon/en/support/0100669916?model=PIXMA+MG5770', '2026-02');
const mg7770W11 = canonAsiaW11('PIXMA MG7770', 'MG7770 MP Drivers Ver.1.01', 'https://asia.canon/en/support/0100670216?model=PIXMA+MG7770', '2026-02');
const e3370W11 = canonAsiaW11('PIXMA E3370', 'E3370 MP Drivers Ver.1.02', 'https://asia.canon/en/support/0101035605?model=PIXMA+E3370', '2026-02');
const e4270W11 = canonAsiaW11('PIXMA E4270', 'E4270 MP Drivers Ver.1.02', 'https://asia.canon/en/support/0100963105?model=PIXMA+E4270', '2026-02');
const tr8570W11 = canonAsiaW11('PIXMA TR8570', 'TR8570 MP Drivers Ver.1.03', 'https://asia.canon/en/support/0100877615?model=PIXMA+TR8570', '2026-02');

// ---------------------------------------------------------------- Canon, macOS: supported on 14/15 but not on 26 Tahoe

const CANON_MAC_SRC = { label: 'Canon Asia: macOS compatibility list for inkjet printers / scanners', url: 'https://asia.canon/en/support/mac-os-compatibility-list-for-inkjet-printer-scanner/notice' };

/** Canon list: "AirPrint" on macOS 14 and 15, "Not Supported" on macOS 26. */
function canonMacAirPrintNotTahoe(model: string): Report {
  return {
    system: 'macos', status: 'partial',
    summary: {
      en: `Canon's macOS list gives AirPrint for the ${model} on macOS 14 Sonoma and 15 Sequoia, but marks it as not supported on macOS 26 Tahoe, so it only works without problems up to Sequoia.`,
      de: `Canons macOS-Liste nennt für den ${model} AirPrint unter macOS 14 Sonoma und 15 Sequoia, führt ihn unter macOS 26 Tahoe aber als nicht unterstützt; problemlos geht es also nur bis Sequoia.`,
      fr: `La liste macOS de Canon indique AirPrint pour la ${model} sous macOS 14 Sonoma et 15 Sequoia, mais la marque comme non prise en charge sous macOS 26 Tahoe : elle ne fonctionne donc sans souci que jusqu'à Sequoia.`,
      es: `La lista de macOS de Canon indica AirPrint para la ${model} en macOS 14 Sonoma y 15 Sequoia, pero la marca como no compatible con macOS 26 Tahoe, así que solo funciona sin problemas hasta Sequoia.`,
      it: `L'elenco macOS di Canon indica AirPrint per la ${model} su macOS 14 Sonoma e 15 Sequoia, ma la segna come non supportata su macOS 26 Tahoe: funziona quindi senza problemi solo fino a Sequoia.`,
      ja: `Canon の macOS 対応表では、${model} は macOS 14 Sonoma と 15 Sequoia では AirPrint で使えるとされていますが、macOS 26 Tahoe では非対応です。問題なく使えるのは Sequoia までです。`,
      nl: `Canons macOS-lijst noemt AirPrint voor de ${model} op macOS 14 Sonoma en 15 Sequoia, maar markeert hem als niet ondersteund op macOS 26 Tahoe; zonder problemen werkt hij dus alleen tot en met Sequoia.`,
      pt: `A lista de macOS da Canon indica AirPrint para a ${model} no macOS 14 Sonoma e 15 Sequoia, mas a marca como não suportada no macOS 26 Tahoe, então ela só funciona sem problemas até o Sequoia.`,
      tr: `Canon'un macOS listesi ${model} için macOS 14 Sonoma ve 15 Sequoia'da AirPrint'i gösteriyor, ancak macOS 26 Tahoe'da desteklenmiyor diyor; yani sorunsuz kullanım yalnızca Sequoia'ya kadar mümkün.`,
    },
    source: CANON_MAC_SRC,
  };
}

/** Canon list: "Install Printer Driver (CUPS Driver)" on macOS 14 and 15, "Not Supported" on macOS 26. */
function canonMacCupsNotTahoe(model: string): Report {
  return {
    system: 'macos', status: 'partial',
    summary: {
      en: `Canon's macOS list says to install Canon's CUPS printer driver for the ${model} on macOS 14 Sonoma and 15 Sequoia, while macOS 26 Tahoe is marked as not supported.`,
      de: `Laut Canons macOS-Liste installiert man für den ${model} unter macOS 14 Sonoma und 15 Sequoia Canons CUPS-Druckertreiber, während macOS 26 Tahoe als nicht unterstützt geführt wird.`,
      fr: `La liste macOS de Canon indique d'installer le pilote d'impression CUPS de Canon pour la ${model} sous macOS 14 Sonoma et 15 Sequoia, alors que macOS 26 Tahoe est marqué comme non pris en charge.`,
      es: `La lista de macOS de Canon indica instalar el controlador de impresora CUPS de Canon para la ${model} en macOS 14 Sonoma y 15 Sequoia, mientras que macOS 26 Tahoe figura como no compatible.`,
      it: `L'elenco macOS di Canon indica di installare il driver di stampa CUPS di Canon per la ${model} su macOS 14 Sonoma e 15 Sequoia, mentre macOS 26 Tahoe risulta non supportato.`,
      ja: `Canon の macOS 対応表では、${model} は macOS 14 Sonoma と 15 Sequoia では Canon の CUPS プリンタードライバーを入れて使うとされ、macOS 26 Tahoe は非対応となっています。`,
      nl: `Volgens Canons macOS-lijst installeer je voor de ${model} op macOS 14 Sonoma en 15 Sequoia Canons CUPS-printerdriver, terwijl macOS 26 Tahoe als niet ondersteund staat vermeld.`,
      pt: `A lista de macOS da Canon diz para instalar o driver de impressora CUPS da Canon para a ${model} no macOS 14 Sonoma e 15 Sequoia, enquanto o macOS 26 Tahoe aparece como não suportado.`,
      tr: `Canon'un macOS listesine göre ${model} için macOS 14 Sonoma ve 15 Sequoia'da Canon'un CUPS yazıcı sürücüsü kuruluyor; macOS 26 Tahoe ise desteklenmiyor olarak işaretli.`,
    },
    source: CANON_MAC_SRC,
  };
}

// ---------------------------------------------------------------- Elgato Game Capture HD60 X / 4K X (system requirements, macOS)

const HD60X_SRC = { label: 'Elgato: Game Capture HD60 X system requirements', url: 'https://help.elgato.com/hc/ko/articles/5293623183501-Elgato-Game-Capture-HD60-X-%EC%8B%9C%EC%8A%A4%ED%85%9C-%EC%9A%94%EA%B5%AC%EC%82%AC%ED%95%AD' };
const CAP4KX_SRC = { label: 'Elgato: Game Capture 4K X system requirements', url: 'https://help.elgato.com/hc/en-us/articles/23635913547021-Elgato-Game-Capture-4K-X-System-Requirements' };

const hd60xMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Elgato\'s requirements for the HD60 X name macOS 11 Big Sur or later on an Apple M1 (or newer) Mac or a quad-core Intel Core i5 of the 4th generation or later, with a built-in USB 3 port.',
    de: 'Elgatos Anforderungen für die HD60 X nennen macOS 11 Big Sur oder neuer auf einem Mac mit Apple M1 (oder neuer) oder einem Quad-Core-Intel-Core-i5 ab der 4. Generation, mit eingebautem USB-3-Anschluss.',
    fr: 'Les exigences d\'Elgato pour la HD60 X citent macOS 11 Big Sur ou ultérieur sur un Mac Apple M1 (ou plus récent) ou à Intel Core i5 quadricœur de 4e génération ou plus, avec un port USB 3 intégré.',
    es: 'Los requisitos de Elgato para la HD60 X indican macOS 11 Big Sur o posterior en un Mac con Apple M1 (o más reciente) o con Intel Core i5 de cuatro núcleos de 4.ª generación o posterior, con un puerto USB 3 integrado.',
    it: 'I requisiti di Elgato per la HD60 X indicano macOS 11 Big Sur o successivo su un Mac con Apple M1 (o più recente) o con Intel Core i5 quad-core di 4ª generazione o successiva, con una porta USB 3 integrata.',
    ja: 'Elgato の HD60 X の動作環境は macOS 11 Big Sur 以降で、Apple M1 以降の Mac か第4世代以降のクアッドコア Intel Core i5 搭載 Mac、内蔵の USB 3 ポートが必要です。',
    nl: 'Elgato’s vereisten voor de HD60 X noemen macOS 11 Big Sur of nieuwer op een Mac met Apple M1 (of nieuwer) of een quad-core Intel Core i5 van de 4e generatie of later, met een ingebouwde USB 3-poort.',
    pt: 'Os requisitos da Elgato para a HD60 X indicam macOS 11 Big Sur ou posterior num Mac com Apple M1 (ou mais recente) ou Intel Core i5 quad-core de 4.ª geração ou posterior, com uma porta USB 3 integrada.',
    tr: 'Elgato\'nun HD60 X gereksinimleri, Apple M1 (veya daha yeni) ya da en az 4. nesil dört çekirdekli Intel Core i5 işlemcili bir Mac\'te macOS 11 Big Sur veya sonrasını ve dahili bir USB 3 bağlantı noktasını belirtiyor.',
  },
  source: HD60X_SRC,
  reported: '2026-06',
};

const cap4kxMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Elgato lists macOS 11 Big Sur or later on an Apple M1 (or newer) or 4th-generation quad-core Intel Core i5 Mac for the 4K X, which wants a USB 3.2 Gen 2 port and captures at lower resolutions on USB 3.2 Gen 1.',
    de: 'Elgato nennt für die 4K X macOS 11 Big Sur oder neuer auf einem Mac mit Apple M1 (oder neuer) oder Quad-Core-Intel-Core-i5 der 4. Generation; sie braucht einen USB-3.2-Gen-2-Anschluss und nimmt an USB 3.2 Gen 1 nur in geringerer Auflösung auf.',
    fr: 'Elgato indique pour la 4K X macOS 11 Big Sur ou ultérieur sur un Mac Apple M1 (ou plus récent) ou Intel Core i5 quadricœur de 4e génération ; elle demande un port USB 3.2 Gen 2 et capture en résolution réduite sur USB 3.2 Gen 1.',
    es: 'Elgato indica para la 4K X macOS 11 Big Sur o posterior en un Mac con Apple M1 (o más reciente) o Intel Core i5 de cuatro núcleos de 4.ª generación; pide un puerto USB 3.2 Gen 2 y en USB 3.2 Gen 1 captura a menor resolución.',
    it: 'Elgato indica per la 4K X macOS 11 Big Sur o successivo su un Mac con Apple M1 (o più recente) o Intel Core i5 quad-core di 4ª generazione; richiede una porta USB 3.2 Gen 2 e su USB 3.2 Gen 1 acquisisce a risoluzione ridotta.',
    ja: 'Elgato は 4K X の動作環境として、Apple M1 以降または第4世代クアッドコア Intel Core i5 搭載 Mac の macOS 11 Big Sur 以降を挙げています。USB 3.2 Gen 2 ポートが推奨で、USB 3.2 Gen 1 では解像度が下がります。',
    nl: 'Elgato noemt voor de 4K X macOS 11 Big Sur of nieuwer op een Mac met Apple M1 (of nieuwer) of een quad-core Intel Core i5 van de 4e generatie; hij vraagt een USB 3.2 Gen 2-poort en neemt op USB 3.2 Gen 1 in lagere resolutie op.',
    pt: 'A Elgato indica para a 4K X macOS 11 Big Sur ou posterior num Mac com Apple M1 (ou mais recente) ou Intel Core i5 quad-core de 4.ª geração; ela pede uma porta USB 3.2 Gen 2 e em USB 3.2 Gen 1 captura em resolução menor.',
    tr: 'Elgato, 4K X için Apple M1 (veya daha yeni) ya da 4. nesil dört çekirdekli Intel Core i5 işlemcili Mac\'lerde macOS 11 Big Sur veya sonrasını belirtiyor; cihaz USB 3.2 Gen 2 bağlantı noktası istiyor, USB 3.2 Gen 1\'de daha düşük çözünürlükte kayıt yapıyor.',
  },
  source: CAP4KX_SRC,
  reported: '2026-06',
};

// ---------------------------------------------------------------- Run

export const run20261221b: Device[] = [
  { slug: 'canon-pixma-ts8070', type: 'printers', brand: 'Canon', model: 'PIXMA TS8070', kind: INKJET_AIO, reports: [ts8070W11, canonMacUnsupported('PIXMA TS8070')] },
  { slug: 'canon-pixma-ts8170', type: 'printers', brand: 'Canon', model: 'PIXMA TS8170', kind: INKJET_AIO, reports: [ts8170W11, canonMacAirPrintNotTahoe('PIXMA TS8170')] },
  { slug: 'canon-pixma-ts8270', type: 'printers', brand: 'Canon', model: 'PIXMA TS8270', kind: INKJET_AIO, reports: [ts8270W11, canonMacAirPrintNotTahoe('PIXMA TS8270')] },
  { slug: 'canon-pixma-mg5770', type: 'printers', brand: 'Canon', model: 'PIXMA MG5770', kind: INKJET_AIO, reports: [mg5770W11, canonMacCupsNotTahoe('PIXMA MG5770')] },
  { slug: 'canon-pixma-mg7770', type: 'printers', brand: 'Canon', model: 'PIXMA MG7770', kind: INKJET_AIO, reports: [mg7770W11, canonMacUnsupported('PIXMA MG7770')] },
  { slug: 'canon-pixma-e3370', type: 'printers', brand: 'Canon', model: 'PIXMA E3370', kind: INKJET_AIO, reports: [e3370W11, canonMacAirPrint('PIXMA E3370')] },
  { slug: 'canon-pixma-e4270', type: 'printers', brand: 'Canon', model: 'PIXMA E4270', kind: INKJET_AIO, reports: [e4270W11, canonMacAirPrint('PIXMA E4270')] },
  { slug: 'canon-pixma-tr8570', type: 'printers', brand: 'Canon', model: 'PIXMA TR8570', kind: INKJET_AIO, reports: [tr8570W11, canonMacAirPrint('PIXMA TR8570')] },
  { slug: 'behringer-umc404hd', type: 'audio', brand: 'Behringer', model: 'U-Phoria UMC404HD', kind: AUDIO_KIND, reports: [behringerMac('UMC404HD', 'https://www.behringer.com/en/products/0805-AAT')] },
  { slug: 'behringer-umc204hd', type: 'audio', brand: 'Behringer', model: 'U-Phoria UMC204HD', kind: AUDIO_KIND, reports: [behringerMac('UMC204HD', 'https://www.behringer.com/en/products/0805-aas')] },
  { slug: 'focusrite-scarlett-18i8-3rd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i8 3rd Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 18i8', 'Scarlett 3rd Gen'), scarlettRangeMac('Scarlett 18i8', 'Scarlett 3rd Gen')] },
  { slug: 'focusrite-scarlett-6i6-2nd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 6i6 2nd Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 6i6', 'Scarlett 2nd Gen'), scarlettRangeMac('Scarlett 6i6', 'Scarlett 2nd Gen')] },
  { slug: 'elgato-game-capture-hd60-x', type: 'capture-cards', brand: 'Elgato', model: 'Game Capture HD60 X', kind: CAPTURE_KIND, reports: [hd60xMac] },
  { slug: 'elgato-game-capture-4k-x', type: 'capture-cards', brand: 'Elgato', model: 'Game Capture 4K X', kind: CAPTURE_KIND, reports: [cap4kxMac] },
];

export const run20261221bExtra: Record<string, Report[]> = {};
