// Run 2026-12-25b: Canon imageCLASS MF4450, i-SENSYS MF4410, i-SENSYS MF226dn, imageCLASS MF229dw (Canon Japan
// Windows 11 and macOS 26 Tahoe download pages); macOS 26 reports for the existing imageCLASS MF249dw and MF4890dw;
// Native Instruments Traktor Audio 2 MK2 / Traktor Audio 6 (NI Windows 11 table + macOS 26 Tahoe statement);
// M-Audio M-Track Eight / AIR 192|14 (M-Audio Windows 11 and macOS 26 Tahoe pages).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, mAudioTahoe, mAudioW11 } from './devices-2026-12-13b';
import { LASER_AIO } from './devices-2026-12-16b';
import { niHardwareW11 } from './devices-2026-12-20b';

// ---------------------------------------------------------------- Canon Japan, Windows 11

export function canonJpW11(model: string, driver: string, url: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Canon Japan's Windows 11 download page for the ${model} offers a 64-bit driver (${driver}), so install that package from Canon's support site.`,
      de: `Canon Japans Windows-11-Downloadseite für den ${model} bietet einen 64-Bit-Treiber (${driver}) an; installiere dieses Paket von Canons Support-Website.`,
      fr: `La page de téléchargement Windows 11 de Canon Japon pour la ${model} propose un pilote 64 bits (${driver}) : installez ce paquet depuis le site d'assistance Canon.`,
      es: `La página de descargas para Windows 11 de Canon Japón para la ${model} ofrece un controlador de 64 bits (${driver}); instala ese paquete desde el sitio de soporte de Canon.`,
      it: `La pagina di download per Windows 11 di Canon Giappone per la ${model} offre un driver a 64 bit (${driver}): installa quel pacchetto dal sito di supporto Canon.`,
      ja: `キヤノン（日本）の ${model} 向け Windows 11 ダウンロードページには 64bit ドライバー（${driver}）が用意されています。キヤノンのサポートサイトからインストールしてください。`,
      nl: `De Windows 11-downloadpagina van Canon Japan voor de ${model} biedt een 64-bitsdriver (${driver}); installeer dat pakket via Canons supportsite.`,
      pt: `A página de downloads para Windows 11 da Canon Japão para a ${model} oferece um driver de 64 bits (${driver}); instale esse pacote pelo site de suporte da Canon.`,
      tr: `Canon Japonya'nın ${model} için Windows 11 indirme sayfası 64 bit bir sürücü (${driver}) sunuyor; bu paketi Canon'un destek sitesinden kur.`,
    },
    source: { label: `Canon Japan: ${model} Windows 11 software`, url },
  };
}

// ---------------------------------------------------------------- Canon Japan, macOS 26 Tahoe

/** Page that was opened at the macOS 26 software list itself (printer + scanner drivers shown). */
export function canonJpTahoe(model: string, url: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Canon Japan's macOS 26 Tahoe download page for the ${model} offers the MF Printer Driver 10.11.14 and Scanner Driver 2.15.22, both listed for macOS 11.7.11 and later.`,
      de: `Canon Japans Downloadseite zu macOS 26 Tahoe für den ${model} bietet MF Printer Driver 10.11.14 und Scanner Driver 2.15.22 an, beide für macOS 11.7.11 und neuer angegeben.`,
      fr: `La page de téléchargement macOS 26 Tahoe de Canon Japon pour la ${model} propose le MF Printer Driver 10.11.14 et le Scanner Driver 2.15.22, tous deux indiqués pour macOS 11.7.11 et versions ultérieures.`,
      es: `La página de descargas para macOS 26 Tahoe de Canon Japón para la ${model} ofrece MF Printer Driver 10.11.14 y Scanner Driver 2.15.22, ambos indicados para macOS 11.7.11 o posterior.`,
      it: `La pagina di download per macOS 26 Tahoe di Canon Giappone per la ${model} offre MF Printer Driver 10.11.14 e Scanner Driver 2.15.22, entrambi indicati per macOS 11.7.11 e successivi.`,
      ja: `キヤノン（日本）の ${model} 向け macOS 26（Tahoe）ダウンロードページには、MF Printer Driver 10.11.14 と Scanner Driver 2.15.22 が用意されており、どちらも macOS 11.7.11 以降に対応とされています。`,
      nl: `De downloadpagina voor macOS 26 Tahoe van Canon Japan voor de ${model} biedt MF Printer Driver 10.11.14 en Scanner Driver 2.15.22, beide vermeld voor macOS 11.7.11 en nieuwer.`,
      pt: `A página de downloads para macOS 26 Tahoe da Canon Japão para a ${model} oferece o MF Printer Driver 10.11.14 e o Scanner Driver 2.15.22, ambos indicados para o macOS 11.7.11 ou posterior.`,
      tr: `Canon Japonya'nın ${model} için macOS 26 Tahoe indirme sayfası MF Printer Driver 10.11.14 ve Scanner Driver 2.15.22 sunuyor; ikisi de macOS 11.7.11 ve sonrası için belirtilmiş.`,
    },
    source: { label: `Canon Japan: ${model} macOS 26 software`, url },
  };
}

/** Page that was opened at the model's OS list (macOS 26 listed among the systems Canon provides software for). */
export function canonJpTahoeListed(model: string, url: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Canon Japan's software page for the ${model} includes macOS 26 Tahoe in its list of systems with Canon drivers, so download the Mac driver from Canon.`,
      de: `Canon Japans Softwareseite für den ${model} führt macOS 26 Tahoe in der Liste der Systeme mit Canon-Treibern; lade den Mac-Treiber bei Canon herunter.`,
      fr: `La page logiciels de Canon Japon pour la ${model} inclut macOS 26 Tahoe dans la liste des systèmes disposant de pilotes Canon : téléchargez le pilote Mac chez Canon.`,
      es: `La página de software de Canon Japón para la ${model} incluye macOS 26 Tahoe en la lista de sistemas con controladores de Canon; descarga el controlador para Mac desde Canon.`,
      it: `La pagina software di Canon Giappone per la ${model} include macOS 26 Tahoe nell'elenco dei sistemi con driver Canon: scarica il driver Mac da Canon.`,
      ja: `キヤノン（日本）の ${model} ソフトウエアページでは、ドライバー提供 OS の一覧に macOS 26（Tahoe）が含まれています。Mac 用ドライバーはキヤノンのサイトから入手してください。`,
      nl: `De softwarepagina van Canon Japan voor de ${model} noemt macOS 26 Tahoe in de lijst met systemen waarvoor Canon drivers levert; download de Mac-driver bij Canon.`,
      pt: `A página de software da Canon Japão para a ${model} inclui o macOS 26 Tahoe na lista de sistemas com drivers da Canon; baixe o driver para Mac no site da Canon.`,
      tr: `Canon Japonya'nın ${model} yazılım sayfası, Canon sürücüsü sunulan sistemler listesinde macOS 26 Tahoe'yu gösteriyor; Mac sürücüsünü Canon'dan indir.`,
    },
    source: { label: `Canon Japan: ${model} software by OS`, url },
  };
}

const MF4400_DRV = 'MF4450/4430/4410 MF Drivers Ver. 20.31';
const MF220_DRV = 'MF229dw/226dn/224dw/222dw MF Drivers Ver. 21.20';

// ---------------------------------------------------------------- Native Instruments Traktor Audio, macOS 26 Tahoe

const NI_TAHOE = { label: 'Native Instruments: macOS 26 Tahoe compatibility statement', url: 'https://support.native-instruments.com/hc/en-us/articles/30349331442717-macOS-26-Tahoe-Compatibility-Statement' };

export function niTahoe(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Native Instruments' macOS 26 Tahoe statement names the ${model} among the hardware devices that are compatible with Tahoe.`,
      de: `Die Erklärung von Native Instruments zu macOS 26 Tahoe nennt das ${model} unter den Hardwaregeräten, die mit Tahoe kompatibel sind.`,
      fr: `La note de Native Instruments sur macOS 26 Tahoe cite la ${model} parmi les appareils compatibles avec Tahoe.`,
      es: `El comunicado de Native Instruments sobre macOS 26 Tahoe nombra la ${model} entre los dispositivos compatibles con Tahoe.`,
      it: `La dichiarazione di Native Instruments su macOS 26 Tahoe cita la ${model} tra i dispositivi compatibili con Tahoe.`,
      ja: `Native Instruments の macOS 26 Tahoe 対応状況ページでは、${model} が Tahoe 対応ハードウェアの一つに挙げられています。`,
      nl: `De verklaring van Native Instruments over macOS 26 Tahoe noemt de ${model} bij de apparaten die compatibel zijn met Tahoe.`,
      pt: `O comunicado da Native Instruments sobre o macOS 26 Tahoe cita a ${model} entre os dispositivos compatíveis com o Tahoe.`,
      tr: `Native Instruments'ın macOS 26 Tahoe açıklaması ${model} modelini Tahoe ile uyumlu donanımlar arasında sayıyor.`,
    },
    source: NI_TAHOE,
    reported: '2026-01',
  };
}

// ---------------------------------------------------------------- Run

export const run20261225b: Device[] = [
  {
    slug: 'canon-imageclass-mf4450', type: 'printers', brand: 'Canon', model: 'imageCLASS MF4450', kind: LASER_AIO,
    reports: [
      canonJpW11('imageCLASS MF4450', MF4400_DRV, 'https://canon.jp/support/software/os/select?os=159&pr=3070'),
      canonJpTahoeListed('imageCLASS MF4450', 'https://canon.jp/support/software/os?pr=3070'),
    ],
  },
  {
    slug: 'canon-i-sensys-mf4410', type: 'printers', brand: 'Canon', model: 'i-SENSYS MF4410', kind: LASER_AIO,
    reports: [
      canonJpW11('i-SENSYS MF4410', MF4400_DRV, 'https://canon.jp/support/software/os/select?pr=3073&os=159'),
      canonJpTahoe('i-SENSYS MF4410', 'https://canon.jp/support/software/os/select?pr=3073&os=170'),
    ],
  },
  {
    slug: 'canon-i-sensys-mf226dn', type: 'printers', brand: 'Canon', model: 'i-SENSYS MF226dn', kind: LASER_AIO,
    reports: [
      canonJpW11('i-SENSYS MF226dn', MF220_DRV, 'https://canon.jp/support/software/os/select?os=159&pr=3681'),
      canonJpTahoeListed('i-SENSYS MF226dn', 'https://canon.jp/support/software/os?pr=3681'),
    ],
  },
  {
    slug: 'canon-imageclass-mf229dw', type: 'printers', brand: 'Canon', model: 'imageCLASS MF229dw', kind: LASER_AIO,
    reports: [
      canonJpW11('imageCLASS MF229dw', MF220_DRV, 'https://canon.jp/support/software/os/select?os=159&pr=3681'),
      canonJpTahoeListed('imageCLASS MF229dw', 'https://canon.jp/support/software/os?pr=3680'),
    ],
  },
  { slug: 'native-instruments-traktor-audio-2-mk2', type: 'audio', brand: 'Native Instruments', model: 'Traktor Audio 2 MK2', kind: AUDIO_KIND, reports: [niHardwareW11('Traktor Audio 2 MK2'), niTahoe('Traktor Audio 2 MK2')] },
  { slug: 'native-instruments-traktor-audio-6', type: 'audio', brand: 'Native Instruments', model: 'Traktor Audio 6', kind: AUDIO_KIND, reports: [niHardwareW11('Traktor Audio 6'), niTahoe('Traktor Audio 6')] },
  { slug: 'm-audio-m-track-eight', type: 'audio', brand: 'M-Audio', model: 'M-Track Eight', kind: AUDIO_KIND, reports: [mAudioW11('M-Track Eight'), mAudioTahoe('M-Track Eight')] },
  { slug: 'm-audio-air-192-14', type: 'audio', brand: 'M-Audio', model: 'AIR 192|14', kind: AUDIO_KIND, reports: [mAudioW11('AIR 192|14'), mAudioTahoe('AIR 192|14')] },
];

export const run20261225bExtra: Record<string, Report[]> = {
  'canon-imageclass-mf249dw': [canonJpTahoe('imageCLASS MF249dw', 'https://canon.jp/support/software/os/select?os=170&pr=4540')],
  'canon-imageclass-mf4890dw': [canonJpTahoe('imageCLASS MF4890dw', 'https://canon.jp/support/software/os/select?os=170&pr=3367')],
};
