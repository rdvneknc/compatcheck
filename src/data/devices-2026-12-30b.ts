// Run 2026-12-30b (depth run): new Canon PIXMA E3470 (Canon Asia Windows driver + Canon IJ Printer Driver for
// Linux), PreSonus Revelator io24 (PreSonus Windows 11 and macOS 26 Tahoe pages) and M-Audio AIR Hub (M-Audio
// Windows 11 and macOS 26 Tahoe pages). Extra reports for existing pages: Linux for Canon PIXMA G1020 / G2020 /
// G3020 / G3060 / TS3470 / TR150 / GM4070 / G7070 and MAXIFY GX6070 / GX7070 (Canon's own IJ Printer Driver for
// Linux, versions 6.00 / 6.10 / 6.20); macOS for Roland UA-4FX2 (Roland macOS table) and M-Audio M-Track Solo
// (M-Audio macOS 26 Tahoe table).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { mAudioW11, mAudioTahoe } from './devices-2026-12-13b';
import { presonusW11, presonusMac } from './devices-2026-12-12a';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';

// ---------------------------------------------------------------- Canon IJ Printer Driver for Linux (Canon Asia)

export function canonIjLinux(model: string, version: string, url: string, distros: string, reported: string): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `Canon publishes its own Linux printer driver for the ${model} (IJ Printer Driver Ver. ${version} for Linux, 64-bit, tested by Canon on ${distros}); it covers printing, so install it from Canon's support site.`,
      de: `Canon bietet für den ${model} einen eigenen Linux-Druckertreiber an (IJ Printer Driver Ver. ${version} for Linux, 64 Bit, von Canon unter ${distros} getestet); er deckt das Drucken ab – installiere ihn von Canons Support-Website.`,
      fr: `Canon publie son propre pilote d'impression Linux pour la ${model} (IJ Printer Driver Ver. ${version} for Linux, 64 bits, testé par Canon sous ${distros}) ; il couvre l'impression, installez-le depuis le site d'assistance Canon.`,
      es: `Canon publica su propio controlador de impresión para Linux para la ${model} (IJ Printer Driver Ver. ${version} for Linux, 64 bits, probado por Canon en ${distros}); cubre la impresión, así que instálalo desde el sitio de soporte de Canon.`,
      it: `Canon pubblica un proprio driver di stampa Linux per la ${model} (IJ Printer Driver Ver. ${version} for Linux, 64 bit, testato da Canon su ${distros}); copre la stampa: installalo dal sito di supporto Canon.`,
      ja: `キヤノンは ${model} 用の Linux プリンタードライバー（IJ Printer Driver Ver. ${version} for Linux、64ビット、キヤノンによる確認環境は ${distros}）を公開しています。印刷用のドライバーなので、キヤノンのサポートサイトからインストールしてください。`,
      nl: `Canon biedt een eigen Linux-printerdriver voor de ${model} (IJ Printer Driver Ver. ${version} for Linux, 64-bit, door Canon getest op ${distros}); die dekt het afdrukken, dus installeer hem via Canons supportsite.`,
      pt: `A Canon publica o seu próprio driver de impressão para Linux para a ${model} (IJ Printer Driver Ver. ${version} for Linux, 64 bits, testado pela Canon no ${distros}); ele cobre a impressão, então instale-o pelo site de suporte da Canon.`,
      tr: `Canon, ${model} için kendi Linux yazıcı sürücüsünü yayımlıyor (IJ Printer Driver Ver. ${version} for Linux, 64 bit, Canon tarafından ${distros} üzerinde test edildi); yazdırmayı kapsıyor, Canon'un destek sitesinden kur.`,
    },
    source: { label: `Canon Asia: IJ Printer Driver Ver. ${version} for Linux`, url },
    reported,
  };
}

const IJ600 = 'https://asia.canon/en/support/0101073901';
const IJ610 = 'https://asia.canon/en/support/0101092001';
const IJ620 = 'https://asia.canon/en/support/0101105701';
const ij600 = (m: string) => canonIjLinux(m, '6.00', IJ600, 'Fedora 31 / Ubuntu 19.10', '2020-06');
const ij610 = (m: string) => canonIjLinux(m, '6.10', IJ610, 'Fedora 32', '2021-07');
const ij620 = (m: string) => canonIjLinux(m, '6.20', IJ620, 'Fedora 33 / Ubuntu 20.10', '2021-04');

// ---------------------------------------------------------------- Roland UA-4FX2, macOS

const ua4fx2Mac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: "Roland's macOS compatibility table (updated November 2026) gives the UA-4FX2 a downloadable driver only up to macOS 13 Ventura and shows it as not supported on macOS 14 Sonoma and newer, including macOS 26 Tahoe.",
    de: 'Rolands macOS-Kompatibilitätstabelle (aktualisiert im November 2026) bietet für das UA-4FX2 nur bis macOS 13 Ventura einen Treiber zum Download und führt es ab macOS 14 Sonoma, also auch unter macOS 26 Tahoe, als nicht unterstützt.',
    fr: "Le tableau de compatibilité macOS de Roland (mis à jour en novembre 2026) ne propose un pilote pour l'UA-4FX2 que jusqu'à macOS 13 Ventura et l'indique comme non pris en charge à partir de macOS 14 Sonoma, macOS 26 Tahoe compris.",
    es: 'La tabla de compatibilidad con macOS de Roland (actualizada en noviembre de 2026) solo ofrece controlador para la UA-4FX2 hasta macOS 13 Ventura y la marca como no compatible desde macOS 14 Sonoma, incluido macOS 26 Tahoe.',
    it: "La tabella di compatibilità macOS di Roland (aggiornata a novembre 2026) offre un driver per la UA-4FX2 solo fino a macOS 13 Ventura e la indica come non supportata da macOS 14 Sonoma in poi, macOS 26 Tahoe compreso.",
    ja: 'Roland の macOS 対応表（2026 年 11 月更新）では、UA-4FX2 のドライバーは macOS 13 Ventura までで、macOS 14 Sonoma 以降（macOS 26 Tahoe を含む）は非対応とされています。',
    nl: 'Rolands macOS-compatibiliteitstabel (bijgewerkt in november 2026) biedt voor de UA-4FX2 alleen tot en met macOS 13 Ventura een driver en vermeldt hem vanaf macOS 14 Sonoma, ook macOS 26 Tahoe, als niet ondersteund.',
    pt: 'A tabela de compatibilidade com macOS da Roland (atualizada em novembro de 2026) só oferece driver para a UA-4FX2 até o macOS 13 Ventura e a indica como não suportada a partir do macOS 14 Sonoma, incluindo o macOS 26 Tahoe.',
    tr: "Roland'ın macOS uyumluluk tablosu (Kasım 2026'da güncellendi) UA-4FX2 için yalnızca macOS 13 Ventura'ya kadar indirilebilir sürücü veriyor ve cihazı macOS 14 Sonoma ve sonrasında, macOS 26 Tahoe dahil, desteklenmiyor olarak gösteriyor.",
  },
  source: { label: 'Roland: Compatibility with macOS (four generations and earlier)', url: 'https://www.roland.com/au/support/support_news/25090811m2' },
  reported: '2026-11',
};

// ---------------------------------------------------------------- M-Audio M-Track Solo, macOS 26 Tahoe

const mTrackSoloTahoe: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: "M-Audio's macOS 26 Tahoe table marks the original M-Track Solo as not supported on both Intel and Apple silicon Macs.",
    de: 'M-Audios Tabelle zu macOS 26 Tahoe führt das ursprüngliche M-Track Solo auf Intel- und Apple-Silicon-Macs als nicht unterstützt.',
    fr: "Le tableau macOS 26 Tahoe de M-Audio indique la M-Track Solo d'origine comme non prise en charge sur Mac Intel comme sur Mac Apple silicon.",
    es: 'La tabla de macOS 26 Tahoe de M-Audio marca la M-Track Solo original como no compatible tanto en Mac con Intel como con Apple silicon.',
    it: 'La tabella macOS 26 Tahoe di M-Audio indica la M-Track Solo originale come non supportata sia sui Mac Intel sia su quelli Apple silicon.',
    ja: 'M-Audio の macOS 26 Tahoe 対応表では、初代 M-Track Solo は Intel Mac・Apple シリコン Mac のどちらでも「非対応」とされています。',
    nl: 'De macOS 26 Tahoe-tabel van M-Audio markeert de oorspronkelijke M-Track Solo als niet ondersteund op zowel Intel- als Apple silicon-Macs.',
    pt: 'A tabela do macOS 26 Tahoe da M-Audio marca a M-Track Solo original como não suportada tanto em Macs Intel como em Macs com Apple silicon.',
    tr: "M-Audio'nun macOS 26 Tahoe tablosu ilk M-Track Solo'yu hem Intel hem Apple silicon Mac'lerde desteklenmiyor olarak gösteriyor.",
  },
  source: { label: 'M-Audio: macOS 26 Tahoe compatibility', url: 'https://support.m-audio.com/en/support/solutions/articles/69000872803-m-audio-macos-26-tahoe-compatibility' },
};

// ---------------------------------------------------------------- Run

const e3470W11 = canonAsiaW11('PIXMA E3470', 'E3470/TS3470 MP Driver Ver.1.04', 'https://asia.canon/en/support/0101091814?model=PIXMA+E3470', '2026-08');

export const run20261230b: Device[] = [
  { slug: 'canon-pixma-e3470', type: 'printers', brand: 'Canon', model: 'PIXMA E3470', kind: INKJET_AIO, reports: [e3470W11, ij610('PIXMA E3470')] },
  { slug: 'presonus-revelator-io24', type: 'audio', brand: 'PreSonus', model: 'Revelator io24', kind: AUDIO_KIND, reports: [presonusW11('Revelator io24'), presonusMac('Revelator io24')] },
  { slug: 'm-audio-air-hub', type: 'audio', brand: 'M-Audio', model: 'AIR Hub', kind: AUDIO_KIND, reports: [mAudioW11('AIR Hub'), mAudioTahoe('AIR Hub')] },
];

export const run20261230bExtra: Record<string, Report[]> = {
  // Canon, Linux (Canon IJ Printer Driver for Linux)
  'canon-pixma-g1020': [ij610('PIXMA G1020')],
  'canon-pixma-g2020': [ij610('PIXMA G2020')],
  'canon-pixma-g3020': [ij610('PIXMA G3020')],
  'canon-pixma-g3060': [ij610('PIXMA G3060')],
  'canon-pixma-ts3470': [ij610('PIXMA TS3470')],
  'canon-pixma-tr150': [ij610('PIXMA TR150')],
  'canon-pixma-gm4070': [ij600('PIXMA GM4070')],
  'canon-pixma-g7070': [ij600('PIXMA G7070')],
  'canon-maxify-gx6070': [ij620('MAXIFY GX6070')],
  'canon-maxify-gx7070': [ij620('MAXIFY GX7070')],
  // Audio, macOS
  'roland-ua-4fx2': [ua4fx2Mac],
  'm-audio-m-track-solo': [mTrackSoloTahoe],
};
