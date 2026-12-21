// Run 2026-12-21a: Canon PIXMA TS9170 / TS9570 / TS6070 / G5070 / G6070 / G7070 and MAXIFY GX6070 (Windows 11 + macOS);
// Focusrite Scarlett 4i4 / 16i16 4th Gen (Windows 11 + macOS); Behringer U-Phoria UMC202HD / UMC22 (macOS);
// Elgato Facecam Pro / Facecam MK.2 (Windows 11 + macOS).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND, canonMacUnsupported } from './devices-2026-12-13b';
import { INKJET_PRINTER } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint, scarlettRangeMac, scarlettRangeW11 } from './devices-2026-12-19a';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

const ts9170W11 = canonAsiaW11('PIXMA TS9170', 'TS9170 MP Drivers Ver.1.03', 'https://asia.canon/en/support/0100883915', '2026-02');
const ts9570W11 = canonAsiaW11('PIXMA TS9570', 'TS9570 MP Drivers Ver.1.06', 'https://asia.canon/en/support/0100964615?model=PIXMA+TS9570', '2026-02');
const ts6070W11 = canonAsiaW11('PIXMA TS6070', 'TS6070 MP Drivers Ver.1.03', 'https://asia.canon/en/support/0100767617', '2026-02');
const g5070W11 = canonAsiaW11('PIXMA G5070', 'G5070 Printer Driver Ver.1.00', 'https://asia.canon/en/support/0101030913', '2024-12');
const g6070W11 = canonAsiaW11('PIXMA G6070', 'G6070 MP Drivers Ver.1.02', 'https://asia.canon/en/support/0101026714', '2026-02');
const g7070W11 = canonAsiaW11('PIXMA G7070', 'G7070 MP Drivers Ver.1.01', 'https://asia.canon/en/support/0101047013?model=3114C', '2026-02');
const gx6070W11 = canonAsiaW11('MAXIFY GX6070', 'GX6000 series Driver setup package 1.3', 'https://asia.canon/en/support/0101103803', '2024-10');

// ---------------------------------------------------------------- Behringer U-Phoria (product pages)

export function behringerMac(model: string, url: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Behringer's ${model} product page says no driver is needed on a Mac because the interface runs through Core Audio; the page names "Mac OS X" in general and no specific macOS version.`,
      de: `Laut Behringers Produktseite zum ${model} braucht man am Mac keinen Treiber, weil das Interface über Core Audio läuft; die Seite nennt nur allgemein „Mac OS X“ und keine bestimmte macOS-Version.`,
      fr: `La page produit Behringer de l'${model} indique qu'aucun pilote n'est nécessaire sur Mac, l'interface passant par Core Audio ; elle cite « Mac OS X » de façon générale, sans version précise de macOS.`,
      es: `La página de producto de Behringer de la ${model} dice que en Mac no hace falta controlador porque la interfaz funciona con Core Audio; la página menciona «Mac OS X» en general y ninguna versión concreta de macOS.`,
      it: `La pagina prodotto Behringer della ${model} dice che su Mac non serve alcun driver perché l'interfaccia funziona tramite Core Audio; la pagina cita «Mac OS X» in generale, senza una versione specifica di macOS.`,
      ja: `Behringer の ${model} 製品ページでは、Core Audio で動作するため Mac ではドライバー不要とされています。対応 OS は「Mac OS X」とだけ書かれ、具体的な macOS のバージョンは示されていません。`,
      nl: `Volgens Behringers productpagina van de ${model} is op een Mac geen driver nodig, omdat de interface via Core Audio werkt; de pagina noemt alleen algemeen "Mac OS X" en geen specifieke macOS-versie.`,
      pt: `A página do produto ${model} da Behringer diz que no Mac não é preciso driver, pois a interface funciona via Core Audio; a página cita "Mac OS X" de forma geral, sem uma versão específica do macOS.`,
      tr: `Behringer'in ${model} ürün sayfasına göre arayüz Core Audio ile çalıştığı için Mac'te sürücü gerekmiyor; sayfa yalnızca genel olarak "Mac OS X" diyor, belirli bir macOS sürümü belirtmiyor.`,
    },
    source: { label: `Behringer: ${model} product page`, url },
  };
}

// ---------------------------------------------------------------- Elgato Facecam Pro / Facecam MK.2 (system requirements)

const FACECAM_PRO_SRC = { label: 'Elgato: Facecam Pro system requirements', url: 'https://help.elgato.com/hc/en-us/articles/15617788822029-Elgato-Facecam-Pro-System-Requirements' };
const FACECAM_MK2_SRC = { label: 'Elgato: Facecam MK.2 system requirements', url: 'https://help.elgato.com/hc/en-us/articles/24162241010317-Elgato-Facecam-MK-2-System-Requirements' };

const facecamProW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Elgato\'s Facecam Pro requirements call for 64-bit Windows 10 or newer, which includes Windows 11, on an Intel or AMD PC with a USB 3.0 (or faster) USB-C connection.',
    de: 'Elgatos Anforderungen für die Facecam Pro nennen 64-Bit-Windows 10 oder neuer, also auch Windows 11, auf einem Intel- oder AMD-PC mit USB-C-Anschluss ab USB 3.0.',
    fr: 'Les exigences d\'Elgato pour la Facecam Pro demandent Windows 10 64 bits ou plus récent, donc Windows 11 compris, sur un PC Intel ou AMD avec une connexion USB-C en USB 3.0 ou plus.',
    es: 'Los requisitos de Elgato para la Facecam Pro piden Windows 10 de 64 bits o posterior, lo que incluye Windows 11, en un PC Intel o AMD con conexión USB-C de USB 3.0 o superior.',
    it: 'I requisiti di Elgato per la Facecam Pro richiedono Windows 10 a 64 bit o successivo, quindi anche Windows 11, su un PC Intel o AMD con collegamento USB-C USB 3.0 o superiore.',
    ja: 'Elgato の Facecam Pro の動作環境は 64ビット版 Windows 10 以降（Windows 11 を含む）で、Intel または AMD の PC と USB 3.0 以上の USB-C 接続が必要です。',
    nl: 'Elgato’s vereisten voor de Facecam Pro vragen 64-bits Windows 10 of nieuwer, dus ook Windows 11, op een Intel- of AMD-pc met een USB-C-aansluiting van minstens USB 3.0.',
    pt: 'Os requisitos da Elgato para a Facecam Pro pedem Windows 10 de 64 bits ou mais recente, o que inclui o Windows 11, num PC Intel ou AMD com ligação USB-C de USB 3.0 ou superior.',
    tr: 'Elgato\'nun Facecam Pro gereksinimleri, Windows 11 dahil 64 bit Windows 10 veya daha yenisini, Intel ya da AMD işlemcili bir bilgisayarı ve en az USB 3.0 hızında USB-C bağlantısını istiyor.',
  },
  source: FACECAM_PRO_SRC,
};

const facecamProMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Elgato lists macOS 11 or newer on Intel and Apple silicon Macs for the Facecam Pro, connected over USB 3.0 (or faster) USB-C.',
    de: 'Elgato nennt für die Facecam Pro macOS 11 oder neuer auf Intel- und Apple-Silicon-Macs, angeschlossen über USB-C ab USB 3.0.',
    fr: 'Elgato indique macOS 11 ou ultérieur sur Mac Intel et Apple silicon pour la Facecam Pro, branchée en USB-C USB 3.0 ou plus.',
    es: 'Elgato indica macOS 11 o posterior en Mac con Intel y Apple silicon para la Facecam Pro, conectada por USB-C de USB 3.0 o superior.',
    it: 'Elgato indica macOS 11 o successivo su Mac Intel e Apple silicon per la Facecam Pro, collegata via USB-C USB 3.0 o superiore.',
    ja: 'Elgato は Facecam Pro の対応環境として、Intel Mac と Apple シリコン Mac の macOS 11 以降、USB 3.0 以上の USB-C 接続を挙げています。',
    nl: 'Elgato noemt voor de Facecam Pro macOS 11 of nieuwer op Intel- en Apple silicon-Macs, aangesloten via USB-C van minstens USB 3.0.',
    pt: 'A Elgato indica macOS 11 ou posterior em Macs Intel e Apple silicon para a Facecam Pro, ligada por USB-C de USB 3.0 ou superior.',
    tr: 'Elgato, Facecam Pro için Intel ve Apple silicon Mac\'lerde macOS 11 veya sonrasını ve en az USB 3.0 hızında USB-C bağlantısını belirtiyor.',
  },
  source: FACECAM_PRO_SRC,
};

const facecamMk2W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Elgato\'s Facecam MK.2 requirements name 64-bit Windows 10 or newer on Intel or AMD processors, so Windows 11 PCs with those chips are covered.',
    de: 'Elgatos Anforderungen für die Facecam MK.2 nennen 64-Bit-Windows 10 oder neuer mit Intel- oder AMD-Prozessor; Windows-11-PCs mit diesen Chips sind also abgedeckt.',
    fr: 'Les exigences d\'Elgato pour la Facecam MK.2 citent Windows 10 64 bits ou plus récent avec processeur Intel ou AMD : les PC Windows 11 équipés de ces puces sont donc couverts.',
    es: 'Los requisitos de Elgato para la Facecam MK.2 indican Windows 10 de 64 bits o posterior con procesador Intel o AMD, así que los PC con Windows 11 y esos chips están cubiertos.',
    it: 'I requisiti di Elgato per la Facecam MK.2 indicano Windows 10 a 64 bit o successivo con processore Intel o AMD, quindi i PC Windows 11 con questi chip sono coperti.',
    ja: 'Elgato の Facecam MK.2 の動作環境は Intel または AMD プロセッサーでの 64ビット版 Windows 10 以降なので、これらのチップを積んだ Windows 11 PC も対象です。',
    nl: 'Elgato’s vereisten voor de Facecam MK.2 noemen 64-bits Windows 10 of nieuwer met een Intel- of AMD-processor, dus Windows 11-pc’s met die chips vallen eronder.',
    pt: 'Os requisitos da Elgato para a Facecam MK.2 indicam Windows 10 de 64 bits ou mais recente com processador Intel ou AMD, portanto PCs com Windows 11 e esses chips estão cobertos.',
    tr: 'Elgato\'nun Facecam MK.2 gereksinimleri Intel veya AMD işlemcide 64 bit Windows 10 veya daha yenisini belirtiyor; bu işlemcilere sahip Windows 11 bilgisayarlar da kapsamda.',
  },
  source: FACECAM_MK2_SRC,
  reported: '2026-05',
};

const facecamMk2Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Elgato lists macOS 12 Monterey or newer, on Intel or Apple silicon Macs, as the requirement for the Facecam MK.2.',
    de: 'Elgato nennt für die Facecam MK.2 macOS 12 Monterey oder neuer auf Intel- oder Apple-Silicon-Macs.',
    fr: 'Elgato indique macOS 12 Monterey ou ultérieur, sur Mac Intel ou Apple silicon, comme prérequis de la Facecam MK.2.',
    es: 'Elgato indica macOS 12 Monterey o posterior, en Mac con Intel o Apple silicon, como requisito de la Facecam MK.2.',
    it: 'Elgato indica macOS 12 Monterey o successivo, su Mac Intel o Apple silicon, come requisito della Facecam MK.2.',
    ja: 'Elgato は Facecam MK.2 の動作環境として、Intel または Apple シリコン Mac の macOS 12 Monterey 以降を挙げています。',
    nl: 'Elgato noemt macOS 12 Monterey of nieuwer, op Intel- of Apple silicon-Macs, als vereiste voor de Facecam MK.2.',
    pt: 'A Elgato indica o macOS 12 Monterey ou posterior, em Macs Intel ou Apple silicon, como requisito da Facecam MK.2.',
    tr: 'Elgato, Facecam MK.2 için gereksinim olarak Intel veya Apple silicon Mac\'lerde macOS 12 Monterey veya sonrasını gösteriyor.',
  },
  source: FACECAM_MK2_SRC,
  reported: '2026-05',
};

// ---------------------------------------------------------------- Run

export const run20261221a: Device[] = [
  { slug: 'canon-pixma-ts9170', type: 'printers', brand: 'Canon', model: 'PIXMA TS9170', kind: INKJET_AIO, reports: [ts9170W11, canonMacAirPrint('PIXMA TS9170')] },
  { slug: 'canon-pixma-ts9570', type: 'printers', brand: 'Canon', model: 'PIXMA TS9570', kind: INKJET_AIO, reports: [ts9570W11, canonMacAirPrint('PIXMA TS9570')] },
  { slug: 'canon-pixma-ts6070', type: 'printers', brand: 'Canon', model: 'PIXMA TS6070', kind: INKJET_AIO, reports: [ts6070W11, canonMacUnsupported('PIXMA TS6070')] },
  { slug: 'canon-pixma-g5070', type: 'printers', brand: 'Canon', model: 'PIXMA G5070', kind: INKJET_PRINTER, reports: [g5070W11, canonMacAirPrint('PIXMA G5070')] },
  { slug: 'canon-pixma-g6070', type: 'printers', brand: 'Canon', model: 'PIXMA G6070', kind: INKJET_AIO, reports: [g6070W11, canonMacAirPrint('PIXMA G6070')] },
  { slug: 'canon-pixma-g7070', type: 'printers', brand: 'Canon', model: 'PIXMA G7070', kind: INKJET_AIO, reports: [g7070W11, canonMacAirPrint('PIXMA G7070')] },
  { slug: 'canon-maxify-gx6070', type: 'printers', brand: 'Canon', model: 'MAXIFY GX6070', kind: INKJET_AIO, reports: [gx6070W11, canonMacAirPrint('MAXIFY GX6070')] },
  { slug: 'focusrite-scarlett-4i4-4th-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 4i4 4th Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 4i4', 'Scarlett 4th Gen'), scarlettRangeMac('Scarlett 4i4', 'Scarlett 4th Gen')] },
  { slug: 'focusrite-scarlett-16i16-4th-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 16i16 4th Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 16i16', 'Scarlett 4th Gen'), scarlettRangeMac('Scarlett 16i16', 'Scarlett 4th Gen')] },
  { slug: 'behringer-umc202hd', type: 'audio', brand: 'Behringer', model: 'U-Phoria UMC202HD', kind: AUDIO_KIND, reports: [behringerMac('UMC202HD', 'https://www.behringer.com/en/products/0805-AAR')] },
  { slug: 'behringer-umc22', type: 'audio', brand: 'Behringer', model: 'U-Phoria UMC22', kind: AUDIO_KIND, reports: [behringerMac('UMC22', 'https://www.behringer.com/en/products/0805-AAJ')] },
  { slug: 'elgato-facecam-pro', type: 'webcams', brand: 'Elgato', model: 'Facecam Pro', kind: WEBCAM_KIND, reports: [facecamProW11, facecamProMac] },
  { slug: 'elgato-facecam-mk2', type: 'webcams', brand: 'Elgato', model: 'Facecam MK.2', kind: WEBCAM_KIND, reports: [facecamMk2W11, facecamMk2Mac] },
];

export const run20261221aExtra: Record<string, Report[]> = {};
