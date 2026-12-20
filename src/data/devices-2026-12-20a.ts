// Run 2026-12-20a: Canon PIXMA TS3370 / TS3470 / G570 / G670 (Windows 11 + macOS AirPrint);
// Windows 11 reports for CanoScan LiDE 120 / LiDE 220 /
// LiDE 400 / 9000F Mark II and PIXMA MG3570; Logitech HD Pro Webcam C910 and HD Webcam C510 (macOS);
// Focusrite Clarett+ 2Pre, Vocaster One, Vocaster Two (Windows 11 + macOS).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND } from './devices-2026-12-13b';
import { INKJET_PRINTER } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint, scarlettRangeMac, scarlettRangeW11 } from './devices-2026-12-19a';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

const ts3370W11 = canonAsiaW11('PIXMA TS3370', 'TS3370 series MP Drivers Ver.1.05', 'https://asia.canon/en/support/0101035514?model=PIXMA+TS3370', '2026-02');
const ts3470W11 = canonAsiaW11('PIXMA TS3470', 'E3470/TS3470 MP Driver Ver.1.04', 'https://asia.canon/en/support/0101091814?model=PIXMA+TS3470', '2026-08');
const g570W11 = canonAsiaW11('PIXMA G570', 'G570 Printer Driver Ver.1.03', 'https://asia.canon/en/support/0101102914?model=PIXMA+G570', '2026-07');
const g670W11 = canonAsiaW11('PIXMA G670', 'G670 MP Driver Ver.1.03', 'https://asia.canon/en/support/0101102616?model=PIXMA+G670', '2026-07');

const lide120W11 = canonAsiaW11('CanoScan LiDE 120', 'CanoScan LiDE 120 Scanner Driver Ver.1.03', 'https://hk.canon/en/support/0101095401', '2021-10');
const lide220W11 = canonAsiaW11('CanoScan LiDE 220', 'CanoScan LiDE 220 Scanner Driver Ver.1.04', 'https://asia.canon/en/support/0101095502', '2021-10');
const lide400W11 = canonAsiaW11('CanoScan LiDE 400', 'CanoScan LiDE 400 Scanner Driver Ver.1.01', 'https://asia.canon/en/support/0100963702', '2021-10');
const s9000f2W11 = canonAsiaW11('CanoScan 9000F Mark II', '9000F MarkII Scanner Driver Ver. 1.02', 'https://asia.canon/en/support/0101095301', '2021-10');
const mg3570W11 = canonAsiaW11('PIXMA MG3570', 'MG3500 series MP Drivers Ver. 1.01', 'https://asia.canon/en/support/0100609201?model=PIXMA+MG3570', '2021-10');

// ---------------------------------------------------------------- Logitech on macOS (Logitech UVC Mac support page)

function logiUvcMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Logitech's UVC webcam page for Mac lists the ${model} as a camera supported on Mac; it uses the camera driver that comes with macOS, so only basic controls are available.`,
      de: `Logitechs Seite zu UVC-Webcams am Mac führt die ${model} als am Mac unterstützte Kamera; sie nutzt den mit macOS gelieferten Kameratreiber, daher gibt es nur grundlegende Einstellungen.`,
      fr: `La page de Logitech sur les webcams UVC pour Mac indique la ${model} comme caméra prise en charge sur Mac ; elle utilise le pilote de caméra fourni avec macOS, donc seuls les réglages de base sont disponibles.`,
      es: `La página de Logitech sobre webcams UVC para Mac indica la ${model} como cámara compatible con Mac; usa el controlador de cámara que incluye macOS, por lo que solo hay ajustes básicos.`,
      it: `La pagina di Logitech sulle webcam UVC per Mac indica la ${model} come fotocamera supportata su Mac; usa il driver della fotocamera fornito con macOS, quindi sono disponibili solo i controlli di base.`,
      ja: `Logitech の Mac 向け UVC ウェブカメラのページでは、${model} が Mac 対応カメラとして掲載されています。macOS に付属するカメラドライバーで動くため、使える設定は基本的なものだけです。`,
      nl: `Logitechs pagina over UVC-webcams voor de Mac noemt de ${model} als camera die op de Mac wordt ondersteund; hij gebruikt de cameradriver van macOS, dus alleen basisinstellingen zijn beschikbaar.`,
      pt: `A página da Logitech sobre webcams UVC para Mac indica a ${model} como câmera suportada no Mac; ela usa o driver de câmera que vem com o macOS, então só há controles básicos.`,
      tr: `Logitech'in Mac için UVC web kameraları sayfası ${model} modelini Mac'te desteklenen kameralar arasında gösteriyor; kamera macOS ile gelen sürücüyü kullandığı için yalnızca temel ayarlar mevcut.`,
    },
    source: { label: 'Logitech: UVC webcam support for Mac', url: 'https://support.logi.com/hc/en-us/articles/360023207634' },
  };
}

// ---------------------------------------------------------------- Focusrite Vocaster on Windows 11 (warning in Focusrite's table)

const vocasterW11 = (model: string): Report => ({
  system: 'windows-11', status: 'works',
  summary: {
    en: `Focusrite's Windows compatibility table marks the Vocaster range, which includes the ${model}, as compatible with Windows 11 24H2 on Intel/AMD and ARM64 PCs, but flags Vocaster Hub freezing on Intel/AMD and says Vocaster Hub does not run on ARM64, where the standalone driver 4.150.0 is used instead.`,
    de: `Focusrites Windows-Kompatibilitätstabelle führt die Vocaster-Serie, zu der der ${model} gehört, als kompatibel mit Windows 11 24H2 auf Intel/AMD- und ARM64-PCs, warnt aber vor Hängern von Vocaster Hub auf Intel/AMD und gibt an, dass Vocaster Hub auf ARM64 nicht läuft; dort wird stattdessen der eigenständige Treiber 4.150.0 verwendet.`,
    fr: `Le tableau de compatibilité Windows de Focusrite indique la gamme Vocaster, dont fait partie le ${model}, comme compatible avec Windows 11 24H2 sur PC Intel/AMD et ARM64, mais signale des blocages de Vocaster Hub sur Intel/AMD et précise que Vocaster Hub ne fonctionne pas sur ARM64, où l'on utilise plutôt le pilote autonome 4.150.0.`,
    es: `La tabla de compatibilidad con Windows de Focusrite marca la gama Vocaster, que incluye el ${model}, como compatible con Windows 11 24H2 en PC Intel/AMD y ARM64, pero advierte de bloqueos de Vocaster Hub en Intel/AMD e indica que Vocaster Hub no funciona en ARM64, donde se usa en su lugar el controlador independiente 4.150.0.`,
    it: `La tabella di compatibilità Windows di Focusrite indica la gamma Vocaster, che comprende il ${model}, come compatibile con Windows 11 24H2 su PC Intel/AMD e ARM64, ma segnala blocchi di Vocaster Hub su Intel/AMD e precisa che Vocaster Hub non funziona su ARM64, dove si usa invece il driver autonomo 4.150.0.`,
    ja: `Focusrite の Windows 対応表では、${model} を含む Vocaster シリーズが Intel/AMD と ARM64 の Windows 11 24H2 で対応とされていますが、Intel/AMD では Vocaster Hub がフリーズする問題が注記され、ARM64 では Vocaster Hub が動作しないため単体ドライバー 4.150.0 を使うとされています。`,
    nl: `Focusrites Windows-compatibiliteitstabel noemt de Vocaster-reeks, waartoe de ${model} behoort, compatibel met Windows 11 24H2 op Intel/AMD- en ARM64-pc's, maar waarschuwt voor vastlopen van Vocaster Hub op Intel/AMD en meldt dat Vocaster Hub niet werkt op ARM64, waar in plaats daarvan de losse driver 4.150.0 wordt gebruikt.`,
    pt: `A tabela de compatibilidade com Windows da Focusrite marca a linha Vocaster, que inclui o ${model}, como compatível com o Windows 11 24H2 em PCs Intel/AMD e ARM64, mas alerta para travamentos do Vocaster Hub em Intel/AMD e diz que o Vocaster Hub não funciona em ARM64, onde se usa o driver independente 4.150.0.`,
    tr: `Focusrite'ın Windows uyumluluk tablosu, ${model} modelinin de dahil olduğu Vocaster serisini Intel/AMD ve ARM64 bilgisayarlarda Windows 11 24H2 ile uyumlu gösteriyor; ancak Intel/AMD'de Vocaster Hub'ın donabildiği konusunda uyarıyor ve ARM64'te Vocaster Hub'ın çalışmadığını, orada bağımsız 4.150.0 sürücüsünün kullanıldığını belirtiyor.`,
  },
  source: { label: 'Focusrite: Windows compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/14369604878738' },
  reported: '2026-12',
});

// ---------------------------------------------------------------- Run

export const run20261220a: Device[] = [
  { slug: 'canon-pixma-ts3370', type: 'printers', brand: 'Canon', model: 'PIXMA TS3370', kind: INKJET_AIO, reports: [ts3370W11, canonMacAirPrint('PIXMA TS3370')] },
  { slug: 'canon-pixma-ts3470', type: 'printers', brand: 'Canon', model: 'PIXMA TS3470', kind: INKJET_AIO, reports: [ts3470W11, canonMacAirPrint('PIXMA TS3470')] },
  { slug: 'canon-pixma-g570', type: 'printers', brand: 'Canon', model: 'PIXMA G570', kind: INKJET_PRINTER, reports: [g570W11, canonMacAirPrint('PIXMA G570')] },
  { slug: 'canon-pixma-g670', type: 'printers', brand: 'Canon', model: 'PIXMA G670', kind: INKJET_AIO, reports: [g670W11, canonMacAirPrint('PIXMA G670')] },
  { slug: 'logitech-c910', type: 'webcams', brand: 'Logitech', model: 'HD Pro Webcam C910', kind: WEBCAM_KIND, reports: [logiUvcMac('HD Pro Webcam C910')] },
  { slug: 'logitech-c510', type: 'webcams', brand: 'Logitech', model: 'HD Webcam C510', kind: WEBCAM_KIND, reports: [logiUvcMac('HD Webcam C510')] },
  { slug: 'focusrite-clarett-plus-2pre', type: 'audio', brand: 'Focusrite', model: 'Clarett+ 2Pre', kind: AUDIO_KIND, reports: [scarlettRangeW11('Clarett+ 2Pre', 'Clarett+'), scarlettRangeMac('Clarett+ 2Pre', 'Clarett+')] },
  { slug: 'focusrite-vocaster-one', type: 'audio', brand: 'Focusrite', model: 'Vocaster One', kind: AUDIO_KIND, reports: [vocasterW11('Vocaster One'), scarlettRangeMac('Vocaster One', 'Vocaster')] },
  { slug: 'focusrite-vocaster-two', type: 'audio', brand: 'Focusrite', model: 'Vocaster Two', kind: AUDIO_KIND, reports: [vocasterW11('Vocaster Two'), scarlettRangeMac('Vocaster Two', 'Vocaster')] },
];

export const run20261220aExtra: Record<string, Report[]> = {
  'canon-canoscan-lide-120': [lide120W11],
  'canon-canoscan-lide-220': [lide220W11],
  'canon-canoscan-lide-400': [lide400W11],
  'canon-canoscan-9000f-mark-ii': [s9000f2W11],
  'canon-pixma-mg3570': [mg3570W11],
};
