// Run 2026-12-20b: Canon PIXMA G4000 / G4010 / TS5170 / TS5370 / TS6370 / TS8370 / E4570 (Windows 11 + macOS);
// Focusrite Clarett+ 4Pre / 8Pre (Windows 11 + macOS); Native Instruments Komplete Audio 1 (Windows 11 + macOS 26)
// and Komplete Audio 6 MK1 (Windows 11).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, canonMacCups } from './devices-2026-12-13b';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint, scarlettRangeMac, scarlettRangeW11 } from './devices-2026-12-19a';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

const g4000W11 = canonAsiaW11('PIXMA G4000', 'G4000 MP Drivers Ver.1.02', 'https://asia.canon/en/support/0100799016?model=PIXMA+G4000', '2026-02');
const g4010W11 = canonAsiaW11('PIXMA G4010', 'G4010 MP Drivers Ver.1.03', 'https://asia.canon/en/support/0100911714?model=PIXMA+G4010', '2026-02');
const ts5170W11 = canonAsiaW11('PIXMA TS5170', 'TS5170 MP Drivers Ver.1.03', 'https://asia.canon/en/support/0100877116', '2026-02');
const ts5370W11 = canonAsiaW11('PIXMA TS5370', 'TS5370 MP Drivers Ver.1.07', 'https://asia.canon/en/support/0101035815?model=PIXMA+TS5370', '2026-02');
const ts6370W11 = canonAsiaW11('PIXMA TS6370', 'TS6370 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0101036115?model=PIXMA+TS6370', '2026-02');
const ts8370W11 = canonAsiaW11('PIXMA TS8370', 'TS8370 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0101036415?model=PIXMA+TS8370', '2026-02');
const e4570W11 = canonAsiaW11('PIXMA E4570', 'TR4670S/E4570 series MP Driver Ver.1.05', 'https://asia.canon/en/support/0101116816?model=PIXMA+E4570', '2026-07');

// ---------------------------------------------------------------- Native Instruments

const NI_W11 = { label: 'Native Instruments: Windows 11 compatibility', url: 'https://support.native-instruments.com/support/solutions/articles/69000879304-native-access-windows-11-compatibility-news' };
const NI_TAHOE = { label: 'Native Instruments: macOS 26 Tahoe compatibility statement', url: 'https://support.native-instruments.com/hc/en-us/articles/30349331442717-macOS-26-Tahoe-Compatibility-Statement' };

export function niHardwareW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `The ${model} appears in Native Instruments' table of hardware supported on Windows 11; get its driver from NI (Native Access or the NI website).`,
      de: `Das ${model} steht in der Tabelle von Native Instruments mit der unter Windows 11 unterstützten Hardware; den Treiber gibt es bei NI (Native Access oder NI-Website).`,
      fr: `La ${model} figure dans le tableau Native Instruments du matériel pris en charge sous Windows 11 ; son pilote s'obtient auprès de NI (Native Access ou site de NI).`,
      es: `La ${model} aparece en la tabla de Native Instruments de hardware compatible con Windows 11; su controlador se obtiene de NI (Native Access o la web de NI).`,
      it: `La ${model} compare nella tabella di Native Instruments dell'hardware supportato su Windows 11; il driver si scarica da NI (Native Access o sito di NI).`,
      ja: `${model} は Native Instruments の Windows 11 対応ハードウェア表に載っています。ドライバーは NI（Native Access または NI のサイト）から入手してください。`,
      nl: `De ${model} staat in de tabel van Native Instruments met hardware die op Windows 11 wordt ondersteund; de driver haal je bij NI (Native Access of de NI-website).`,
      pt: `A ${model} aparece na tabela da Native Instruments de hardware suportado no Windows 11; o driver é obtido da NI (Native Access ou site da NI).`,
      tr: `${model}, Native Instruments'ın Windows 11'de desteklenen donanım tablosunda yer alıyor; sürücüsünü NI'den (Native Access ya da NI sitesi) edin.`,
    },
    source: NI_W11,
  };
}

const ka1Tahoe: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Native Instruments\' macOS 26 Tahoe statement lists the Komplete Audio 1 among the hardware that is compatible with Tahoe.',
    de: 'Die Erklärung von Native Instruments zu macOS 26 Tahoe führt das Komplete Audio 1 unter der mit Tahoe kompatiblen Hardware.',
    fr: 'La note de Native Instruments sur macOS 26 Tahoe cite la Komplete Audio 1 parmi le matériel compatible avec Tahoe.',
    es: 'El comunicado de Native Instruments sobre macOS 26 Tahoe incluye la Komplete Audio 1 entre el hardware compatible con Tahoe.',
    it: 'La dichiarazione di Native Instruments su macOS 26 Tahoe elenca la Komplete Audio 1 tra l\'hardware compatibile con Tahoe.',
    ja: 'Native Instruments の macOS 26 Tahoe 対応状況ページでは、Komplete Audio 1 が Tahoe 対応ハードウェアに含まれています。',
    nl: 'De verklaring van Native Instruments over macOS 26 Tahoe noemt de Komplete Audio 1 bij de hardware die compatibel is met Tahoe.',
    pt: 'O comunicado da Native Instruments sobre o macOS 26 Tahoe inclui a Komplete Audio 1 entre o hardware compatível com o Tahoe.',
    tr: 'Native Instruments\'ın macOS 26 Tahoe açıklaması, Komplete Audio 1\'i Tahoe ile uyumlu donanımlar arasında gösteriyor.',
  },
  source: NI_TAHOE,
  reported: '2026-01',
};

// ---------------------------------------------------------------- Run

export const run20261220b: Device[] = [
  { slug: 'canon-pixma-g4000', type: 'printers', brand: 'Canon', model: 'PIXMA G4000', kind: INKJET_AIO, reports: [g4000W11, canonMacCups('PIXMA G4000')] },
  { slug: 'canon-pixma-g4010', type: 'printers', brand: 'Canon', model: 'PIXMA G4010', kind: INKJET_AIO, reports: [g4010W11, canonMacAirPrint('PIXMA G4010')] },
  { slug: 'canon-pixma-ts5170', type: 'printers', brand: 'Canon', model: 'PIXMA TS5170', kind: INKJET_AIO, reports: [ts5170W11, canonMacAirPrint('PIXMA TS5170')] },
  { slug: 'canon-pixma-ts5370', type: 'printers', brand: 'Canon', model: 'PIXMA TS5370', kind: INKJET_AIO, reports: [ts5370W11, canonMacAirPrint('PIXMA TS5370')] },
  { slug: 'canon-pixma-ts6370', type: 'printers', brand: 'Canon', model: 'PIXMA TS6370', kind: INKJET_AIO, reports: [ts6370W11, canonMacAirPrint('PIXMA TS6370')] },
  { slug: 'canon-pixma-ts8370', type: 'printers', brand: 'Canon', model: 'PIXMA TS8370', kind: INKJET_AIO, reports: [ts8370W11, canonMacAirPrint('PIXMA TS8370')] },
  { slug: 'canon-pixma-e4570', type: 'printers', brand: 'Canon', model: 'PIXMA E4570', kind: INKJET_AIO, reports: [e4570W11, canonMacAirPrint('PIXMA E4570')] },
  { slug: 'focusrite-clarett-plus-4pre', type: 'audio', brand: 'Focusrite', model: 'Clarett+ 4Pre', kind: AUDIO_KIND, reports: [scarlettRangeW11('Clarett+ 4Pre', 'Clarett+'), scarlettRangeMac('Clarett+ 4Pre', 'Clarett+')] },
  { slug: 'focusrite-clarett-plus-8pre', type: 'audio', brand: 'Focusrite', model: 'Clarett+ 8Pre', kind: AUDIO_KIND, reports: [scarlettRangeW11('Clarett+ 8Pre', 'Clarett+'), scarlettRangeMac('Clarett+ 8Pre', 'Clarett+')] },
  { slug: 'native-instruments-komplete-audio-1', type: 'audio', brand: 'Native Instruments', model: 'Komplete Audio 1', kind: AUDIO_KIND, reports: [niHardwareW11('Komplete Audio 1'), ka1Tahoe] },
  { slug: 'native-instruments-komplete-audio-6', type: 'audio', brand: 'Native Instruments', model: 'Komplete Audio 6 (MK1)', kind: AUDIO_KIND, reports: [niHardwareW11('Komplete Audio 6 (MK1)')] },
];

export const run20261220bExtra: Record<string, Report[]> = {};
