// Run 2026-12-19b: Canon PIXMA TS207 / TS3170 / G2060 / G3060 (Windows 11 + macOS AirPrint);
// Windows 11 reports for Canon PIXMA MG3670 / iX6870 / PRO-10 / PRO-100 / MG5670 / MG2970 / TS5070;
// PreSonus Studio 192; Focusrite Scarlett Solo 4th Gen / Scarlett 18i20 3rd Gen / Scarlett 18i20 2nd Gen;
// macOS report for the Logitech C310.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { INKJET_PRINTER } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';
import { presonusMac, presonusW11 } from './devices-2026-12-12a';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint, scarlettRangeMac, scarlettRangeW11 } from './devices-2026-12-19a';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

const ts207W11 = canonAsiaW11('PIXMA TS207', 'TS207 Printer Driver Ver.1.02', 'https://asia.canon/en/support/0100904814?model=PIXMA+TS207', '2023-07');
const ts3170W11 = canonAsiaW11('PIXMA TS3170', 'TS3170 MP Drivers Ver.1.03', 'https://asia.canon/en/support/0100875914?model=PIXMA+TS3170', '2026-02');
const g2060W11 = canonAsiaW11('PIXMA G2060', 'G2020/G2060 series MP Driver Ver.1.04', 'https://asia.canon/en/support/0101091503', '2026-08');
const g3060W11 = canonAsiaW11('PIXMA G3060', 'G3020/G3060 series MP Driver Ver.1.04', 'https://asia.canon/en/support/0101091402', '2026-08');

const mg3670W11 = canonAsiaW11('PIXMA MG3670', 'MG3670 MP Drivers Ver. 1.04', 'https://asia.canon/en/support/0100669214', '2026-02');
const ix6870W11 = canonAsiaW11('PIXMA iX6870', 'iX6870 Printer Driver Ver. 1.04', 'https://asia.canon/en/support/0100683114?model=PIXMA+iX6870', '2025-01');
const pro10W11 = canonAsiaW11('PIXMA PRO-10', 'PRO-10 series Printer Driver Ver. 1.06', 'https://asia.canon/en/support/0100454401?model=PIXMA+PRO-10', '2021-10');
const pro100W11 = canonAsiaW11('PIXMA PRO-100', 'PRO-100 series Printer Driver Ver.1.07', 'https://asia.canon/en/support/0100452901?model=PIXMA+PRO-100', '2021-10');
const mg5670W11 = canonAsiaW11('PIXMA MG5670', 'MG5600 series MP Drivers Ver. 1.01', 'https://asia.canon/en/support/0100600501?model=PIXMA+MG5670', '2021-10');
const mg2970W11 = canonAsiaW11('PIXMA MG2970', 'MG2900 series MP Drivers Ver. 1.01', 'https://asia.canon/en/support/0100599501?model=PIXMA+MG2970', '2021-10');
const ts5070W11 = canonAsiaW11('PIXMA TS5070', 'TS5070 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0100768416?model=PIXMA+TS5070', '2026-02');

// ---------------------------------------------------------------- Logitech C310 on macOS (Logitech UVC Mac support page)

const c310Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Logitech\'s page on UVC webcams for Mac lists the HD Webcam C310 among the models it officially supports on Mac; it runs on the camera driver built into macOS, which gives only basic controls.',
    de: 'Logitechs Seite zu UVC-Webcams am Mac führt die HD Webcam C310 unter den offiziell am Mac unterstützten Modellen; sie läuft mit dem in macOS eingebauten Kameratreiber, der nur grundlegende Einstellungen bietet.',
    fr: 'La page de Logitech sur les webcams UVC pour Mac cite la HD Webcam C310 parmi les modèles officiellement pris en charge sur Mac ; elle utilise le pilote de caméra intégré à macOS, qui n\'offre que des réglages de base.',
    es: 'La página de Logitech sobre webcams UVC para Mac incluye la HD Webcam C310 entre los modelos que admite oficialmente en Mac; funciona con el controlador de cámara integrado en macOS, que solo ofrece ajustes básicos.',
    it: 'La pagina di Logitech sulle webcam UVC per Mac elenca la HD Webcam C310 tra i modelli supportati ufficialmente su Mac; funziona con il driver della fotocamera integrato in macOS, che offre solo controlli di base.',
    ja: 'Logitech の Mac 向け UVC ウェブカメラのページでは、HD Webcam C310 が Mac で公式にサポートされるモデルに含まれています。macOS 標準のカメラドライバーで動作し、使える設定は基本的なものに限られます。',
    nl: 'Logitechs pagina over UVC-webcams voor de Mac noemt de HD Webcam C310 bij de modellen die officieel op de Mac worden ondersteund; hij werkt met de in macOS ingebouwde cameradriver, die alleen basisinstellingen biedt.',
    pt: 'A página da Logitech sobre webcams UVC para Mac inclui a HD Webcam C310 entre os modelos oficialmente suportados no Mac; ela funciona com o driver de câmera embutido no macOS, que oferece apenas controles básicos.',
    tr: 'Logitech\'in Mac için UVC web kameraları sayfası HD Webcam C310\'u Mac\'te resmî olarak desteklenen modeller arasında gösteriyor; kamera macOS\'un yerleşik sürücüsüyle çalışıyor, bu sürücü yalnızca temel ayarları sunuyor.',
  },
  source: { label: 'Logitech: UVC webcam support for Mac', url: 'https://support.logi.com/hc/en-us/articles/360023207634' },
};

// ---------------------------------------------------------------- Run

export const run20261219b: Device[] = [
  { slug: 'canon-pixma-ts207', type: 'printers', brand: 'Canon', model: 'PIXMA TS207', kind: INKJET_PRINTER, reports: [ts207W11, canonMacAirPrint('PIXMA TS207')] },
  { slug: 'canon-pixma-ts3170', type: 'printers', brand: 'Canon', model: 'PIXMA TS3170', kind: INKJET_AIO, reports: [ts3170W11, canonMacAirPrint('PIXMA TS3170')] },
  { slug: 'canon-pixma-g2060', type: 'printers', brand: 'Canon', model: 'PIXMA G2060', kind: INKJET_AIO, reports: [g2060W11, canonMacAirPrint('PIXMA G2060')] },
  { slug: 'canon-pixma-g3060', type: 'printers', brand: 'Canon', model: 'PIXMA G3060', kind: INKJET_AIO, reports: [g3060W11, canonMacAirPrint('PIXMA G3060')] },
  { slug: 'presonus-studio-192', type: 'audio', brand: 'PreSonus', model: 'Studio 192', kind: AUDIO_KIND, reports: [presonusW11('Studio 192'), presonusMac('Studio 192')] },
  { slug: 'focusrite-scarlett-solo-4th-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett Solo 4th Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett Solo', 'Scarlett 4th Gen'), scarlettRangeMac('Scarlett Solo', 'Scarlett 4th Gen')] },
  { slug: 'focusrite-scarlett-18i20-3rd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i20 3rd Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 18i20', 'Scarlett 3rd Gen'), scarlettRangeMac('Scarlett 18i20', 'Scarlett 3rd Gen')] },
  { slug: 'focusrite-scarlett-18i20-2nd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i20 2nd Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 18i20', 'Scarlett 2nd Gen'), scarlettRangeMac('Scarlett 18i20', 'Scarlett 2nd Gen')] },
];

export const run20261219bExtra: Record<string, Report[]> = {
  'canon-pixma-mg3670': [mg3670W11],
  'canon-pixma-ix6870': [ix6870W11],
  'canon-pixma-pro-10': [pro10W11],
  'canon-pixma-pro-100': [pro100W11],
  'canon-pixma-mg5670': [mg5670W11],
  'canon-pixma-mg2970': [mg2970W11],
  'canon-pixma-ts5070': [ts5070W11],
  'logitech-c310': [c310Mac],
};
