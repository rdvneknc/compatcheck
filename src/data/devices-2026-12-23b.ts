// Run 2026-12-23b: Canon PIXMA G1000 / TR150 / iX6560 / MG6670 / E480 / GM2070 / GM4070 (Windows 11 driver pages + Canon Asia macOS list);
// Roland Rubix44 / UA-4FX2 / UA-101 / UA-4FX (Roland's Windows and macOS compatibility tables);
// Razer Kiyo Pro on macOS (Razer Insider thread).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND, canonMacCups, canonMacUnsupported } from './devices-2026-12-13b';
import { INKJET_PRINTER, rolandW11AutoDriver, rolandW11Driver, rubixMac } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint } from './devices-2026-12-19a';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

const g1000W11 = canonAsiaW11('PIXMA G1000', 'G1000 series Printer Driver Ver.2.91', 'https://asia.canon/en/support/0100697702?model=PIXMA+G1000', '2021-10');
const tr150W11 = canonAsiaW11('PIXMA TR150', 'TR150 series Printer Driver Ver.1.03', 'https://asia.canon/en/support/0101069903?model=PIXMA+TR150', '2024-12');
const ix6560W11 = canonAsiaW11('PIXMA iX6560', 'iX6500 series Printer Driver Ver. 2.56c', 'https://asia.canon/en/support/0100683201?model=PIXMA+iX6560', '2021-10');
const mg6670W11 = canonAsiaW11('PIXMA MG6670', 'MG6600 series MP Drivers Ver. 1.01', 'https://asia.canon/en/support/0100598901?model=PIXMA+MG6670', '2021-10');
const e480W11 = canonAsiaW11('PIXMA E480', 'E480 series MP Drivers Ver. 1.02', 'https://asia.canon/en/support/0100653601?model=PIXMA+E480', '2021-10');
const gm2070W11 = canonAsiaW11('PIXMA GM2070', 'GM2070 Printer Driver Ver.1.02', 'https://asia.canon/en/support/0101026913?model=PIXMA+GM2070', '2025-01');
const gm4070W11 = canonAsiaW11('PIXMA GM4070', 'GM4070 MP Drivers Ver.1.02', 'https://asia.canon/en/support/0101046813?model=PIXMA+GM4070', '2026-02');

// ---------------------------------------------------------------- Roland (official Windows table: "No" = not compatible, no plans to support)

const ROLAND_WIN = { label: 'Roland: Compatibility with Windows', url: 'https://www.roland.com/us/support/support_news/25090811win1' };

function rolandW11No(model: string): Report {
  return {
    system: 'windows-11', status: 'broken',
    summary: {
      en: `Roland's Windows compatibility table lists the ${model} as not compatible with Windows 11 and says there are no plans to add support.`,
      de: `Rolands Windows-Kompatibilitätstabelle führt das ${model} als nicht kompatibel mit Windows 11, eine Unterstützung ist laut Roland nicht geplant.`,
      fr: `Le tableau de compatibilité Windows de Roland indique l'${model} comme non compatible avec Windows 11, sans prise en charge prévue.`,
      es: `La tabla de compatibilidad con Windows de Roland indica que la ${model} no es compatible con Windows 11 y que no está previsto darle soporte.`,
      it: `La tabella di compatibilità Windows di Roland indica la ${model} come non compatibile con Windows 11, senza piani di supporto.`,
      ja: `Roland の Windows 対応表では、${model} は Windows 11 非対応で、今後対応する予定もないとされています。`,
      nl: `Rolands Windows-compatibiliteitstabel noemt de ${model} niet compatibel met Windows 11, en ondersteuning staat volgens Roland niet gepland.`,
      pt: `A tabela de compatibilidade com Windows da Roland lista a ${model} como incompatível com o Windows 11 e sem planos de suporte.`,
      tr: `Roland'ın Windows uyumluluk tablosu ${model} modelini Windows 11 ile uyumsuz gösteriyor ve destek eklenmesinin planlanmadığını belirtiyor.`,
    },
    source: ROLAND_WIN,
    reported: '2026-10',
  };
}

// ---------------------------------------------------------------- Razer Kiyo Pro, macOS (Razer Insider)

const kiyoProMac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: 'On a Mac the Kiyo Pro shows up as a standard webcam without any driver, but Razer Synapse has no macOS support for it, so camera settings and the wider field of view are only reachable through third-party apps such as Webcam Settings or CameraController.',
    de: 'Am Mac wird die Kiyo Pro ohne Treiber als normale Webcam erkannt, Razer Synapse unterstützt sie unter macOS aber nicht; Kameraeinstellungen und das weitere Sichtfeld erreicht man nur über Drittanbieter-Apps wie Webcam Settings oder CameraController.',
    fr: 'Sur Mac, la Kiyo Pro est reconnue comme une webcam standard sans pilote, mais Razer Synapse ne la prend pas en charge sous macOS : les réglages de la caméra et le champ de vision élargi ne sont accessibles qu\'avec des applications tierces comme Webcam Settings ou CameraController.',
    es: 'En un Mac la Kiyo Pro aparece como una webcam estándar sin controlador, pero Razer Synapse no la admite en macOS, así que los ajustes de la cámara y el campo de visión más amplio solo se alcanzan con apps de terceros como Webcam Settings o CameraController.',
    it: 'Su Mac la Kiyo Pro viene riconosciuta come webcam standard senza driver, ma Razer Synapse non la supporta su macOS: le impostazioni della fotocamera e il campo visivo più ampio si raggiungono solo con app di terze parti come Webcam Settings o CameraController.',
    ja: 'Mac では Kiyo Pro はドライバーなしで標準的な Web カメラとして認識されますが、Razer Synapse は macOS で Kiyo Pro に対応していないため、カメラ設定や広い画角は Webcam Settings や CameraController などのサードパーティ製アプリでしか変更できません。',
    nl: 'Op een Mac wordt de Kiyo Pro zonder driver herkend als gewone webcam, maar Razer Synapse ondersteunt hem niet op macOS; camera-instellingen en het bredere beeldveld zijn alleen bereikbaar via apps van derden zoals Webcam Settings of CameraController.',
    pt: 'No Mac a Kiyo Pro é reconhecida como uma webcam padrão sem driver, mas o Razer Synapse não a suporta no macOS, então as configurações da câmera e o campo de visão mais amplo só ficam acessíveis com apps de terceiros como Webcam Settings ou CameraController.',
    tr: 'Mac\'te Kiyo Pro sürücü gerekmeden standart bir web kamerası olarak tanınıyor, ancak Razer Synapse macOS\'ta onu desteklemiyor; kamera ayarlarına ve geniş görüş açısına yalnızca Webcam Settings veya CameraController gibi üçüncü taraf uygulamalarla ulaşılabiliyor.',
  },
  source: { label: 'Razer Insider: Why is there no Mac software for the Kiyo Pro?', url: 'https://insider.razer.com/broadcaster-13/why-is-there-no-mac-software-for-the-kiyo-pro-44961' },
  reported: '2025-06',
};

// ---------------------------------------------------------------- Run

export const run20261223b: Device[] = [
  { slug: 'canon-pixma-g1000', type: 'printers', brand: 'Canon', model: 'PIXMA G1000', kind: INKJET_PRINTER, reports: [g1000W11, canonMacCups('PIXMA G1000')] },
  { slug: 'canon-pixma-tr150', type: 'printers', brand: 'Canon', model: 'PIXMA TR150', kind: INKJET_PRINTER, reports: [tr150W11, canonMacAirPrint('PIXMA TR150')] },
  { slug: 'canon-pixma-ix6560', type: 'printers', brand: 'Canon', model: 'PIXMA iX6560', kind: INKJET_PRINTER, reports: [ix6560W11, canonMacUnsupported('PIXMA iX6560')] },
  { slug: 'canon-pixma-mg6670', type: 'printers', brand: 'Canon', model: 'PIXMA MG6670', kind: INKJET_AIO, reports: [mg6670W11, canonMacUnsupported('PIXMA MG6670')] },
  { slug: 'canon-pixma-e480', type: 'printers', brand: 'Canon', model: 'PIXMA E480', kind: INKJET_AIO, reports: [e480W11, canonMacUnsupported('PIXMA E480')] },
  { slug: 'canon-pixma-gm2070', type: 'printers', brand: 'Canon', model: 'PIXMA GM2070', kind: INKJET_PRINTER, reports: [gm2070W11, canonMacUnsupported('PIXMA GM2070')] },
  { slug: 'canon-pixma-gm4070', type: 'printers', brand: 'Canon', model: 'PIXMA GM4070', kind: INKJET_AIO, reports: [gm4070W11, canonMacUnsupported('PIXMA GM4070')] },
  { slug: 'roland-rubix44', type: 'audio', brand: 'Roland', model: 'Rubix44', kind: AUDIO_KIND, reports: [rolandW11Driver('Rubix44'), rubixMac('Rubix44')] },
  { slug: 'roland-ua-4fx2', type: 'audio', brand: 'Roland', model: 'UA-4FX2', kind: AUDIO_KIND, reports: [rolandW11AutoDriver('UA-4FX2')] },
  { slug: 'roland-ua-101', type: 'audio', brand: 'Roland', model: 'UA-101', kind: AUDIO_KIND, reports: [rolandW11No('UA-101')] },
  { slug: 'roland-ua-4fx', type: 'audio', brand: 'Roland', model: 'UA-4FX', kind: AUDIO_KIND, reports: [rolandW11No('UA-4FX')] },
  { slug: 'razer-kiyo-pro', type: 'webcams', brand: 'Razer', model: 'Kiyo Pro', kind: WEBCAM_KIND, reports: [kiyoProMac] },
];

export const run20261223bExtra: Record<string, Report[]> = {};
