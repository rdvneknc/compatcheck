// Run 2026-12-24b: Canon PIXMA MX397 / MX727 / MX927 / PRO-1 (Canon Asia / Canon Malaysia Windows 11 driver pages + Canon Asia
// macOS list); Steinberg UR28M / UR824 / UR-RT2 / UR-RT4 (Steinberg's Windows 11 and macOS Tahoe compatibility tables);
// PreSonus AudioBox USB (PreSonus' Windows 11 and macOS 26 Tahoe compatibility articles).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, canonMacUnsupported } from './devices-2026-12-13b';
import { PHOTO_PRINTER } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { presonusMac, presonusW11 } from './devices-2026-12-12a';

// ---------------------------------------------------------------- Canon, Windows 11 (driver pages, all "Last Updated 15-Oct-2021")

const mx397W11 = canonAsiaW11('PIXMA MX397', 'MX390 series MP Drivers Ver. 1.00', 'https://asia.canon/en/support/0100476801', '2021-10');
const mx727W11 = canonAsiaW11('PIXMA MX727', 'MX720 series MP Drivers Ver.1.01', 'https://asia.canon/en/support/0100477601?model=PIXMA+MX727', '2021-10');
const mx927W11 = canonAsiaW11('PIXMA MX927', 'MX920 series MP Drivers Ver.1.01', 'https://asia.canon/en/support/0100477801?model=PIXMA+MX927', '2021-10');
const pro1W11: Report = {
  ...canonAsiaW11('PIXMA PRO-1', 'PRO-1 series Printer Driver Ver.2.03', 'https://my.canon/en/support/0100402101', '2021-10'),
  source: { label: 'Canon Malaysia: PIXMA PRO-1 driver (PRO-1 series Printer Driver Ver.2.03)', url: 'https://my.canon/en/support/0100402101' },
};

// ---------------------------------------------------------------- Steinberg (hardware tables: Windows 11 dated 2024-01-29, macOS Tahoe dated 2026-07-17)

const STEINBERG_W11 = { label: 'Steinberg: Windows 11 product compatibility', url: 'https://www.steinberg.help/r/windows-11-product-compatibility' };
const STEINBERG_TAHOE = { label: 'Steinberg: macOS Tahoe product compatibility', url: 'https://www.steinberg.help/r/macos-tahoe-steinberg-product-compatibility' };

export function steinbergW11v(model: string, version: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Steinberg's Windows 11 hardware table rates the ${model} as compatible (version ${version} in the table), so the current driver and TOOLS from Steinberg's site are all it needs.`,
      de: `Steinbergs Windows-11-Hardwaretabelle stuft das ${model} als kompatibel ein (Version ${version} in der Tabelle); der aktuelle Treiber und die TOOLS von Steinbergs Website genügen.`,
      fr: `Le tableau matériel Windows 11 de Steinberg classe l'${model} comme compatible (version ${version} dans le tableau) : le pilote et les TOOLS actuels du site Steinberg suffisent.`,
      es: `La tabla de hardware para Windows 11 de Steinberg califica la ${model} como compatible (versión ${version} en la tabla), así que basta con el controlador y las TOOLS actuales de la web de Steinberg.`,
      it: `La tabella hardware per Windows 11 di Steinberg classifica l'${model} come compatibile (versione ${version} nella tabella): bastano il driver e i TOOLS attuali dal sito di Steinberg.`,
      ja: `Steinberg の Windows 11 ハードウェア対応表では ${model} は「対応」（表のバージョンは ${version}）とされており、Steinberg のサイトにある最新のドライバーと TOOLS を入れれば使えます。`,
      nl: `Steinbergs Windows 11-hardwaretabel noemt de ${model} compatibel (versie ${version} in de tabel); de actuele driver en TOOLS van Steinbergs site zijn genoeg.`,
      pt: `A tabela de hardware para Windows 11 da Steinberg classifica a ${model} como compatível (versão ${version} na tabela), então bastam o driver e as TOOLS atuais do site da Steinberg.`,
      tr: `Steinberg'in Windows 11 donanım tablosu ${model} modelini uyumlu gösteriyor (tablodaki sürüm ${version}); Steinberg'in sitesindeki güncel sürücü ve TOOLS yeterli.`,
    },
    source: STEINBERG_W11,
    reported: '2024-01',
  };
}

function steinbergTahoeV(model: string, version: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Steinberg lists the ${model} (version ${version}) as compatible with macOS 26 Tahoe on Intel Macs and native on Apple silicon, provided Yamaha Steinberg USB Driver 3.1.7 or newer is installed; the bundled plug-ins need Basic FX Suite 3.0.0.`,
      de: `Steinberg führt das ${model} (Version ${version}) unter macOS 26 Tahoe als kompatibel auf Intel-Macs und nativ auf Apple Silicon, sofern der Yamaha Steinberg USB Driver 3.1.7 oder neuer installiert ist; die mitgelieferten Plug-ins brauchen die Basic FX Suite 3.0.0.`,
      fr: `Steinberg indique l'${model} (version ${version}) comme compatible avec macOS 26 Tahoe sur Mac Intel et native sur Apple silicon, à condition d'installer le Yamaha Steinberg USB Driver 3.1.7 ou plus récent ; les plug-ins fournis exigent la Basic FX Suite 3.0.0.`,
      es: `Steinberg indica la ${model} (versión ${version}) como compatible con macOS 26 Tahoe en Mac con Intel y nativa en Apple silicon, siempre que esté instalado el Yamaha Steinberg USB Driver 3.1.7 o posterior; los plug-ins incluidos requieren Basic FX Suite 3.0.0.`,
      it: `Steinberg indica l'${model} (versione ${version}) come compatibile con macOS 26 Tahoe sui Mac Intel e nativa su Apple silicon, purché sia installato lo Yamaha Steinberg USB Driver 3.1.7 o successivo; i plug-in inclusi richiedono la Basic FX Suite 3.0.0.`,
      ja: `Steinberg は ${model}（バージョン ${version}）を、Yamaha Steinberg USB Driver 3.1.7 以降を入れた場合に macOS 26 Tahoe の Intel Mac で「対応」、Apple シリコンで「ネイティブ対応」としています。付属プラグインには Basic FX Suite 3.0.0 が必要です。`,
      nl: `Steinberg noemt de ${model} (versie ${version}) compatibel met macOS 26 Tahoe op Intel-Macs en native op Apple silicon, mits Yamaha Steinberg USB Driver 3.1.7 of nieuwer is geïnstalleerd; de meegeleverde plug-ins hebben Basic FX Suite 3.0.0 nodig.`,
      pt: `A Steinberg indica a ${model} (versão ${version}) como compatível com o macOS 26 Tahoe em Macs Intel e nativa em Apple silicon, desde que o Yamaha Steinberg USB Driver 3.1.7 ou mais recente esteja instalado; os plug-ins incluídos exigem a Basic FX Suite 3.0.0.`,
      tr: `Steinberg, Yamaha Steinberg USB Driver 3.1.7 veya üstü kurulu olduğu sürece ${model} modelini (sürüm ${version}) macOS 26 Tahoe'da Intel Mac'lerde uyumlu, Apple silicon'da yerel (native) olarak gösteriyor; birlikte gelen eklentiler için Basic FX Suite 3.0.0 gerekiyor.`,
    },
    source: STEINBERG_TAHOE,
    reported: '2026-07',
  };
}

// ---------------------------------------------------------------- Run

export const run20261224b: Device[] = [
  { slug: 'canon-pixma-mx397', type: 'printers', brand: 'Canon', model: 'PIXMA MX397', kind: INKJET_AIO, reports: [mx397W11, canonMacUnsupported('PIXMA MX397')] },
  { slug: 'canon-pixma-mx727', type: 'printers', brand: 'Canon', model: 'PIXMA MX727', kind: INKJET_AIO, reports: [mx727W11, canonMacUnsupported('PIXMA MX727')] },
  { slug: 'canon-pixma-mx927', type: 'printers', brand: 'Canon', model: 'PIXMA MX927', kind: INKJET_AIO, reports: [mx927W11, canonMacUnsupported('PIXMA MX927')] },
  { slug: 'canon-pixma-pro-1', type: 'printers', brand: 'Canon', model: 'PIXMA PRO-1', kind: PHOTO_PRINTER, reports: [pro1W11, canonMacUnsupported('PIXMA PRO-1')] },
  { slug: 'steinberg-ur28m', type: 'audio', brand: 'Steinberg', model: 'UR28M', kind: AUDIO_KIND, reports: [steinbergW11v('UR28M', '2.2.2'), steinbergTahoeV('UR28M', '2.3.0')] },
  { slug: 'steinberg-ur824', type: 'audio', brand: 'Steinberg', model: 'UR824', kind: AUDIO_KIND, reports: [steinbergW11v('UR824', '2.2.2'), steinbergTahoeV('UR824', '2.3.0')] },
  { slug: 'steinberg-ur-rt2', type: 'audio', brand: 'Steinberg', model: 'UR-RT2', kind: AUDIO_KIND, reports: [steinbergW11v('UR-RT2', '1.1.2'), steinbergTahoeV('UR-RT2', '1.2.0')] },
  { slug: 'steinberg-ur-rt4', type: 'audio', brand: 'Steinberg', model: 'UR-RT4', kind: AUDIO_KIND, reports: [steinbergW11v('UR-RT4', '1.1.2'), steinbergTahoeV('UR-RT4', '1.2.0')] },
  { slug: 'presonus-audiobox-usb', type: 'audio', brand: 'PreSonus', model: 'AudioBox USB', kind: AUDIO_KIND, reports: [presonusW11('AudioBox USB'), presonusMac('AudioBox USB')] },
];

export const run20261224bExtra: Record<string, Report[]> = {};
