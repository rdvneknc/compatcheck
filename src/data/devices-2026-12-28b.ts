// Run 2026-12-28b: MOTU M2 / M4 / M6 (MOTU M2 download page: M-Series installers for Windows 11 and macOS 12–26);
// Canon CanoScan LiDE 40 (Canon Japan OS list); macOS for Canon PIXMA MG5320, MG5250, MG6150, MX410, MX892,
// MP495 and iP4820 (Canon Australia driver lists).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { canonJpMacEnded } from './devices-2026-12-26b';
import { canonJpW11None } from './devices-2026-12-27a';
import { canonAuMacEnded } from './devices-2026-12-27b';

const FLATBED: Localized<string> = { en: 'Flatbed scanner', de: 'Flachbettscanner', fr: 'Scanner à plat', es: 'Escáner plano', it: 'Scanner piano', ja: 'フラットベッドスキャナー', nl: 'Flatbedscanner', pt: 'Scanner de mesa', tr: 'Düz yataklı tarayıcı' };

// ---------------------------------------------------------------- MOTU M-Series

const MOTU_DL = { label: 'MOTU: M2 downloads (M-Series installers)', url: 'https://motu.com/en-us/download/product/408' };

function motuW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `MOTU's current M-Series installer for Windows, which installs the drivers for the M2, M4 and M6, lists Windows 11 as its supported platform, so the ${model} has an official Windows 11 driver.`,
      de: `MOTUs aktueller M-Series-Installer für Windows, der die Treiber für M2, M4 und M6 installiert, nennt Windows 11 als unterstützte Plattform; für das ${model} gibt es also einen offiziellen Windows-11-Treiber.`,
      fr: `L'installateur M-Series actuel de MOTU pour Windows, qui installe les pilotes des M2, M4 et M6, indique Windows 11 comme plateforme prise en charge : le ${model} dispose donc d'un pilote officiel pour Windows 11.`,
      es: `El instalador M-Series actual de MOTU para Windows, que instala los controladores de M2, M4 y M6, indica Windows 11 como plataforma compatible, así que la ${model} tiene controlador oficial para Windows 11.`,
      it: `L'attuale installer M-Series di MOTU per Windows, che installa i driver di M2, M4 e M6, indica Windows 11 come piattaforma supportata: la ${model} ha quindi un driver ufficiale per Windows 11.`,
      ja: `MOTU の現行の Windows 用 M-Series インストーラー（M2・M4・M6 のドライバーを導入）は対応プラットフォームを Windows 11 としており、${model} には公式の Windows 11 ドライバーがあります。`,
      nl: `MOTU’s huidige M-Series-installer voor Windows, die de drivers voor de M2, M4 en M6 installeert, noemt Windows 11 als ondersteund platform; de ${model} heeft dus een officiële Windows 11-driver.`,
      pt: `O instalador M-Series atual da MOTU para Windows, que instala os drivers da M2, M4 e M6, indica o Windows 11 como plataforma suportada, por isso a ${model} tem driver oficial para Windows 11.`,
      tr: `MOTU'nun M2, M4 ve M6 sürücülerini kuran güncel Windows M-Series yükleyicisi desteklenen platform olarak Windows 11'i gösteriyor; yani ${model} için resmi bir Windows 11 sürücüsü var.`,
    },
    source: MOTU_DL,
    reported: '2026-09',
  };
}

function motuMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `MOTU's current M-Series installer for Mac covers all M-Series interfaces, including the ${model}, and lists macOS 12 through macOS 26 Tahoe as supported.`,
      de: `MOTUs aktueller M-Series-Installer für den Mac deckt alle M-Series-Interfaces einschließlich des ${model} ab und nennt macOS 12 bis macOS 26 Tahoe als unterstützt.`,
      fr: `L'installateur M-Series actuel de MOTU pour Mac couvre toutes les interfaces M-Series, ${model} compris, et indique la prise en charge de macOS 12 à macOS 26 Tahoe.`,
      es: `El instalador M-Series actual de MOTU para Mac cubre todas las interfaces M-Series, incluida la ${model}, e indica compatibilidad desde macOS 12 hasta macOS 26 Tahoe.`,
      it: `L'attuale installer M-Series di MOTU per Mac copre tutte le interfacce M-Series, ${model} compresa, e indica come supportati i sistemi da macOS 12 a macOS 26 Tahoe.`,
      ja: `MOTU の現行の Mac 用 M-Series インストーラーは ${model} を含むすべての M-Series に対応し、対応 OS を macOS 12 〜 macOS 26 Tahoe としています。`,
      nl: `MOTU’s huidige M-Series-installer voor de Mac dekt alle M-Series-interfaces, inclusief de ${model}, en noemt macOS 12 tot en met macOS 26 Tahoe als ondersteund.`,
      pt: `O instalador M-Series atual da MOTU para Mac cobre todas as interfaces M-Series, incluindo a ${model}, e indica suporte do macOS 12 ao macOS 26 Tahoe.`,
      tr: `MOTU'nun güncel Mac M-Series yükleyicisi ${model} dahil tüm M-Series arayüzlerini kapsıyor ve macOS 12'den macOS 26 Tahoe'ya kadar olan sürümleri destekli gösteriyor.`,
    },
    source: MOTU_DL,
    reported: '2026-03',
  };
}

// ---------------------------------------------------------------- Canon

const LIDE40_URL = 'https://canon.jp/support/software/os?pr=333';
const AU = 'https://www.canon.com.au/printers/';

// ---------------------------------------------------------------- Run

export const run20261228b: Device[] = [
  { slug: 'motu-m2', type: 'audio', brand: 'MOTU', model: 'M2', kind: AUDIO_KIND, reports: [motuW11('M2'), motuMac('M2')] },
  { slug: 'motu-m4', type: 'audio', brand: 'MOTU', model: 'M4', kind: AUDIO_KIND, reports: [motuW11('M4'), motuMac('M4')] },
  { slug: 'motu-m6', type: 'audio', brand: 'MOTU', model: 'M6', kind: AUDIO_KIND, reports: [motuW11('M6'), motuMac('M6')] },
  { slug: 'canon-canoscan-lide-40', type: 'scanners', brand: 'Canon', model: 'CanoScan LiDE 40', kind: FLATBED, reports: [canonJpW11None('CanoScan LiDE 40', 'Windows 7', LIDE40_URL), canonJpMacEnded('CanoScan LiDE 40', 'Mac OS X 10.6', LIDE40_URL)] },
];

export const run20261228bExtra: Record<string, Report[]> = {
  'canon-pixma-mg5320': [canonAuMacEnded('PIXMA MG5320', 'MG5300 series', 'macOS 10.13', AU + 'pixma-mg5350', 'PIXMA MG5350 (MG5300 series)')],
  'canon-pixma-mg5250': [canonAuMacEnded('PIXMA MG5250', 'MG5200 series', 'macOS 10.13', AU + 'pixma-mg5250')],
  'canon-pixma-mg6150': [canonAuMacEnded('PIXMA MG6150', 'MG6100 series', 'macOS 10.12', AU + 'pixma-mg6150')],
  'canon-pixma-mx410': [canonAuMacEnded('PIXMA MX410', 'MX410 series', 'macOS 10.12', AU + 'pixma-mx410')],
  'canon-pixma-mx892': [canonAuMacEnded('PIXMA MX892', 'MX890 series', 'macOS 10.13', AU + 'pixma-mx895', 'PIXMA MX895 (MX890 series)')],
  'canon-pixma-mp495': [canonAuMacEnded('PIXMA MP495', 'MP495 series', 'macOS 10.12', AU + 'pixma-mp495')],
  'canon-pixma-ip4820': [canonAuMacEnded('PIXMA iP4820', 'iP4800 series', 'macOS 10.12', AU + 'pixma-ip4850', 'PIXMA iP4850 (iP4800 series)')],
};
