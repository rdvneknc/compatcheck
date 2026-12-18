// Run 2026-12-18a: Canon PIXMA iP8770 / MX537 / E510 / MG3270 (Windows 11 + macOS), Audient iD4 / iD14,
// Focusrite Scarlett 18i8 (2nd Gen) / Scarlett 4i4 (3rd Gen), Logitech Brio 300; Logitech C920 on Windows 11.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND, canonMacCups, canonMacUnsupported } from './devices-2026-12-13b';
import { scarlett3Mac } from './devices-2026-12-13a';
import { focusriteW11 } from './devices-2026-12-14b';
import { PHOTO_PRINTER } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

export function canonAsiaW11(model: string, driver: string, url: string, reported: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Canon's download page for the ${model} driver (${driver}) lists Windows 11 among its supported operating systems, so install that driver from Canon's support site.`,
      de: `Canons Download-Seite für den ${model}-Treiber (${driver}) nennt Windows 11 unter den unterstützten Betriebssystemen; installiere diesen Treiber von Canons Support-Website.`,
      fr: `La page de téléchargement Canon du pilote ${model} (${driver}) cite Windows 11 parmi les systèmes pris en charge : installez ce pilote depuis le site d'assistance Canon.`,
      es: `La página de descarga de Canon del controlador de la ${model} (${driver}) incluye Windows 11 entre los sistemas compatibles, así que instala ese controlador desde el sitio de soporte de Canon.`,
      it: `La pagina di download Canon del driver ${model} (${driver}) elenca Windows 11 tra i sistemi supportati: installa quel driver dal sito di supporto Canon.`,
      ja: `Canon の ${model} 用ドライバー（${driver}）のダウンロードページでは、対応 OS に Windows 11 が含まれています。Canon のサポートサイトからこのドライバーをインストールしてください。`,
      nl: `Canons downloadpagina voor de ${model}-driver (${driver}) noemt Windows 11 bij de ondersteunde besturingssystemen; installeer die driver via Canons supportsite.`,
      pt: `A página de download da Canon do driver da ${model} (${driver}) inclui o Windows 11 entre os sistemas compatíveis; instale esse driver pelo site de suporte da Canon.`,
      tr: `Canon'un ${model} sürücüsü (${driver}) indirme sayfası desteklenen işletim sistemleri arasında Windows 11'i gösteriyor; bu sürücüyü Canon'un destek sitesinden kur.`,
    },
    source: { label: `Canon Asia: ${model} driver (${driver})`, url },
    reported,
  };
}

const ip8770W11 = canonAsiaW11('PIXMA iP8770', 'iP8770 Printer Driver Ver. 1.03', 'https://asia.canon/en/support/0100683014?model=PIXMA+iP8770', '2025-01');
const mx537W11 = canonAsiaW11('PIXMA MX537', 'MX530 series MP Drivers Ver. 1.01', 'https://asia.canon/en/support/0100571901?model=PIXMA+MX537', '2021-10');
const e510W11 = canonAsiaW11('PIXMA E510', 'E510 series MP Drivers Ver. 1.03', 'https://asia.canon/en/support/0100427401?model=PIXMA+E510', '2021-10');
const mg3270W11 = canonAsiaW11('PIXMA MG3270', 'MG3200 series MP Drivers Ver. 1.02', 'https://asia.canon/en/support/0100426401?model=PIXMA+MG3270', '2021-10');

// ---------------------------------------------------------------- Audient iD range

const AUDIENT_SRC = { label: 'Audient: iD range compatibility', url: 'https://support.audient.com/hc/en-us/articles/7931530978196-ID-Range-Compatibility' };

function audientW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Audient states that the whole iD range, including the ${model} (MKI and MKII), is compatible with Windows 10 and Windows 11; use the driver from Audient's downloads page.`,
      de: `Laut Audient ist die gesamte iD-Serie, darunter das ${model} (MKI und MKII), mit Windows 10 und Windows 11 kompatibel; den Treiber gibt es auf Audients Download-Seite.`,
      fr: `Selon Audient, toute la gamme iD, dont l'${model} (MKI et MKII), est compatible avec Windows 10 et Windows 11 ; le pilote se trouve sur la page de téléchargements d'Audient.`,
      es: `Audient indica que toda la gama iD, incluida la ${model} (MKI y MKII), es compatible con Windows 10 y Windows 11; el controlador está en la página de descargas de Audient.`,
      it: `Audient dichiara che tutta la gamma iD, compresa la ${model} (MKI e MKII), è compatibile con Windows 10 e Windows 11; il driver si trova nella pagina download di Audient.`,
      ja: `Audient によると、${model}（MKI・MKII）を含む iD シリーズ全体が Windows 10 と Windows 11 に対応しています。ドライバーは Audient のダウンロードページから入手してください。`,
      nl: `Volgens Audient is de hele iD-reeks, waaronder de ${model} (MKI en MKII), compatibel met Windows 10 en Windows 11; de driver staat op Audients downloadpagina.`,
      pt: `A Audient informa que toda a linha iD, incluindo a ${model} (MKI e MKII), é compatível com Windows 10 e Windows 11; o driver está na página de downloads da Audient.`,
      tr: `Audient'a göre ${model} (MKI ve MKII) dahil tüm iD serisi Windows 10 ve Windows 11 ile uyumlu; sürücüyü Audient'ın indirme sayfasından al.`,
    },
    source: AUDIENT_SRC,
    reported: '2026-11',
  };
}

function audientMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Audient lists the ${model} (MKI and MKII) as compatible with macOS 10.13.6 High Sierra through macOS 26 Tahoe, on both Intel and Apple silicon Macs.`,
      de: `Audient führt das ${model} (MKI und MKII) als kompatibel mit macOS 10.13.6 High Sierra bis macOS 26 Tahoe, auf Intel- wie auf Apple-Silicon-Macs.`,
      fr: `Audient indique que l'${model} (MKI et MKII) est compatible de macOS 10.13.6 High Sierra à macOS 26 Tahoe, sur Mac Intel comme sur Apple silicon.`,
      es: `Audient indica que la ${model} (MKI y MKII) es compatible desde macOS 10.13.6 High Sierra hasta macOS 26 Tahoe, en Mac con Intel y con Apple silicon.`,
      it: `Audient indica la ${model} (MKI e MKII) come compatibile da macOS 10.13.6 High Sierra fino a macOS 26 Tahoe, su Mac Intel e Apple silicon.`,
      ja: `Audient は ${model}（MKI・MKII）を macOS 10.13.6 High Sierra から macOS 26 Tahoe まで対応としており、Intel Mac と Apple シリコン Mac の両方で使えます。`,
      nl: `Audient noemt de ${model} (MKI en MKII) compatibel met macOS 10.13.6 High Sierra tot en met macOS 26 Tahoe, op Intel- en Apple silicon-Macs.`,
      pt: `A Audient lista a ${model} (MKI e MKII) como compatível do macOS 10.13.6 High Sierra ao macOS 26 Tahoe, em Macs Intel e Apple silicon.`,
      tr: `Audient, ${model} (MKI ve MKII) modelini Intel ve Apple silicon Mac'lerde macOS 10.13.6 High Sierra'dan macOS 26 Tahoe'ya kadar uyumlu gösteriyor.`,
    },
    source: AUDIENT_SRC,
    reported: '2026-11',
  };
}

// ---------------------------------------------------------------- Logitech

const BRIO300_SRC = { label: 'Logitech: Brio 300 specifications', url: 'https://support.logi.com/hc/en-au/articles/11403607280919-Specification-Brio-300' };

const brio300W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Logitech lists Windows 10 and later as compatible for the Brio 300, which covers Windows 11; it needs a free USB-C port.',
    de: 'Logitech nennt für die Brio 300 Windows 10 und neuer als kompatibel, also auch Windows 11; benötigt wird ein freier USB-C-Anschluss.',
    fr: 'Logitech indique Windows 10 et versions ultérieures comme compatibles pour la Brio 300, donc aussi Windows 11 ; un port USB-C libre est nécessaire.',
    es: 'Logitech indica Windows 10 y posteriores como compatibles para la Brio 300, lo que incluye Windows 11; necesita un puerto USB-C libre.',
    it: 'Logitech indica Windows 10 e successivi come compatibili per la Brio 300, quindi anche Windows 11; serve una porta USB-C libera.',
    ja: 'Logitech は Brio 300 の対応 OS を Windows 10 以降としており、Windows 11 も含まれます。空いている USB-C ポートが必要です。',
    nl: 'Logitech noemt Windows 10 en nieuwer als compatibel voor de Brio 300, dus ook Windows 11; er is een vrije USB-C-poort nodig.',
    pt: 'A Logitech indica Windows 10 e posteriores como compatíveis para a Brio 300, o que inclui o Windows 11; é preciso uma porta USB-C livre.',
    tr: 'Logitech, Brio 300 için Windows 10 ve üstünü uyumlu gösteriyor; bu Windows 11\'i de kapsıyor. Boş bir USB-C bağlantı noktası gerekiyor.',
  },
  source: BRIO300_SRC,
};

const brio300Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Logitech lists macOS 10.15 and later as compatible for the Brio 300, and its Logi Tune app is available for macOS.',
    de: 'Logitech nennt für die Brio 300 macOS 10.15 und neuer als kompatibel; die App Logi Tune gibt es auch für macOS.',
    fr: 'Logitech indique macOS 10.15 et versions ultérieures comme compatibles pour la Brio 300, et l\'application Logi Tune existe pour macOS.',
    es: 'Logitech indica macOS 10.15 y posteriores como compatibles para la Brio 300, y su aplicación Logi Tune está disponible para macOS.',
    it: 'Logitech indica macOS 10.15 e successivi come compatibili per la Brio 300, e l\'app Logi Tune è disponibile per macOS.',
    ja: 'Logitech は Brio 300 の対応 OS を macOS 10.15 以降としており、Logi Tune アプリも macOS 版があります。',
    nl: 'Logitech noemt macOS 10.15 en nieuwer als compatibel voor de Brio 300, en de app Logi Tune is beschikbaar voor macOS.',
    pt: 'A Logitech indica macOS 10.15 e posteriores como compatíveis para a Brio 300, e o app Logi Tune está disponível para macOS.',
    tr: 'Logitech, Brio 300 için macOS 10.15 ve üstünü uyumlu gösteriyor; Logi Tune uygulamasının macOS sürümü de var.',
  },
  source: BRIO300_SRC,
};

const c920W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Logitech\'s C920 technical specifications list "Windows 10 or later" among the supported systems, which covers Windows 11; the webcam works without an extra driver.',
    de: 'Logitechs technische Daten zur C920 nennen „Windows 10 oder neuer“ unter den unterstützten Systemen, also auch Windows 11; die Webcam braucht keinen zusätzlichen Treiber.',
    fr: 'Les caractéristiques techniques de la C920 chez Logitech citent « Windows 10 ou ultérieur » parmi les systèmes pris en charge, ce qui inclut Windows 11 ; la webcam fonctionne sans pilote supplémentaire.',
    es: 'Las especificaciones técnicas de Logitech para la C920 incluyen «Windows 10 o posterior» entre los sistemas compatibles, lo que abarca Windows 11; la webcam funciona sin controlador adicional.',
    it: 'Le specifiche tecniche di Logitech per la C920 indicano "Windows 10 o successivo" tra i sistemi supportati, quindi anche Windows 11; la webcam funziona senza driver aggiuntivi.',
    ja: 'Logitech の C920 技術仕様では対応 OS に「Windows 10 以降」が挙げられており、Windows 11 も含まれます。追加のドライバーなしで使えます。',
    nl: 'Logitechs technische specificaties van de C920 noemen "Windows 10 of nieuwer" bij de ondersteunde systemen, dus ook Windows 11; de webcam werkt zonder extra driver.',
    pt: 'As especificações técnicas da Logitech para a C920 incluem "Windows 10 ou posterior" entre os sistemas compatíveis, o que abrange o Windows 11; a webcam funciona sem driver adicional.',
    tr: 'Logitech\'in C920 teknik özellikleri desteklenen sistemler arasında "Windows 10 veya üstü"nü sayıyor; bu Windows 11\'i de kapsıyor. Web kamerası ek sürücü gerektirmiyor.',
  },
  source: { label: 'Logitech: C920 technical specifications', url: 'https://support.logi.com/hc/en-us/articles/360023307294-C920-Technical-Specifications' },
};

// ---------------------------------------------------------------- Run

export const run20261218a: Device[] = [
  { slug: 'canon-pixma-ip8770', type: 'printers', brand: 'Canon', model: 'PIXMA iP8770', kind: PHOTO_PRINTER, reports: [ip8770W11, canonMacCups('PIXMA iP8770')] },
  { slug: 'canon-pixma-mx537', type: 'printers', brand: 'Canon', model: 'PIXMA MX537', kind: INKJET_AIO, reports: [mx537W11, canonMacCups('PIXMA MX537')] },
  { slug: 'canon-pixma-e510', type: 'printers', brand: 'Canon', model: 'PIXMA E510', kind: INKJET_AIO, reports: [e510W11, canonMacCups('PIXMA E510')] },
  { slug: 'canon-pixma-mg3270', type: 'printers', brand: 'Canon', model: 'PIXMA MG3270', kind: INKJET_AIO, reports: [mg3270W11, canonMacUnsupported('PIXMA MG3270')] },
  { slug: 'audient-id4', type: 'audio', brand: 'Audient', model: 'iD4', kind: AUDIO_KIND, reports: [audientW11('iD4'), audientMac('iD4')] },
  { slug: 'audient-id14', type: 'audio', brand: 'Audient', model: 'iD14', kind: AUDIO_KIND, reports: [audientW11('iD14'), audientMac('iD14')] },
  { slug: 'focusrite-scarlett-18i8-2nd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i8 (2nd Gen)', kind: AUDIO_KIND, reports: [focusriteW11('Scarlett 18i8 (2nd Gen)'), scarlett3Mac('Scarlett 18i8 (2nd Gen)')] },
  { slug: 'focusrite-scarlett-4i4-3rd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 4i4 (3rd Gen)', kind: AUDIO_KIND, reports: [focusriteW11('Scarlett 4i4 (3rd Gen)'), scarlett3Mac('Scarlett 4i4 (3rd Gen)')] },
  { slug: 'logitech-brio-300', type: 'webcams', brand: 'Logitech', model: 'Brio 300', kind: WEBCAM_KIND, reports: [brio300W11, brio300Mac] },
];

export const run20261218aExtra: Record<string, Report[]> = {
  'logitech-c920': [c920W11],
};
