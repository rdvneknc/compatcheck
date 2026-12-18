// Run 2026-12-18b: Canon PIXMA MX477 / E560 / iX6770 (Windows 11 + macOS); Windows 11 reports for Canon PIXMA
// E410 / E470 / MG2570 / iP7270 / MP287 (which only had macOS); PreSonus AudioBox iOne / Studio 26c / Studio 68c;
// Audient iD22 / iD24 / iD44; Logitech Brio 500 / Brio 101 / C505e.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND, canonMacCups } from './devices-2026-12-13b';
import { INKJET_PRINTER } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';
import { presonusMac, presonusW11 } from './devices-2026-12-12a';
import { canonAsiaW11 } from './devices-2026-12-18a';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

const mx477W11 = canonAsiaW11('PIXMA MX477', 'MX470 series MP Drivers Ver.1.02', 'https://asia.canon/en/support/0100571501?model=PIXMA+MX477', '2021-10');
const e560W11 = canonAsiaW11('PIXMA E560', 'E560 MP Drivers Ver. 1.02', 'https://asia.canon/en/support/0100574301?model=PIXMA+E560', '2023-08');
const ix6770W11 = canonAsiaW11('PIXMA iX6770', 'iX6770 Printer Driver Ver. 2.75bb', 'https://asia.canon/en/support/0100683301?model=PIXMA+iX6770', '2023-08');
const e410W11 = canonAsiaW11('PIXMA E410', 'E410 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0100763513?model=PIXMA+E410', '2026-02');
const e470W11 = canonAsiaW11('PIXMA E470', 'E470 MP Drivers Ver.1.05', 'https://asia.canon/en/support/0100763713?model=PIXMA+E470', '2026-02');
const mg2570W11 = canonAsiaW11('PIXMA MG2570', 'MG2570 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0100533326?model=PIXMA+MG2570', '2024-10');
const ip7270W11 = canonAsiaW11('PIXMA iP7270', 'iP7200 series Printer Driver Ver. 1.01', 'https://asia.canon/en/support/0100454601?model=PIXMA+iP7270', '2021-10');
const mp287W11 = canonAsiaW11('PIXMA MP287', 'MP280 series MP Driver Ver. 1.04', 'https://asia.canon/en/support/0100290701?model=PIXMA+MP287', '2021-10');

// ---------------------------------------------------------------- Audient iD range

const AUDIENT_SRC = { label: 'Audient: iD range compatibility', url: 'https://support.audient.com/hc/en-us/articles/7931530978196-ID-Range-Compatibility' };
const AUDIENT_EOL_SRC = { label: 'Audient: end of life for Sono and iD22', url: 'https://audient.com/news/2025/11/18/sono-id22-eol/' };

function audientW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Audient's compatibility article lists the ${model} as part of the iD range that is compatible with Windows 10 and Windows 11; install the driver from Audient's downloads page.`,
      de: `Audients Kompatibilitätsartikel zählt das ${model} zur iD-Serie, die mit Windows 10 und Windows 11 kompatibel ist; installiere den Treiber von Audients Download-Seite.`,
      fr: `L'article de compatibilité d'Audient range l'${model} dans la gamme iD compatible avec Windows 10 et Windows 11 ; installez le pilote depuis la page de téléchargements d'Audient.`,
      es: `El artículo de compatibilidad de Audient incluye la ${model} en la gama iD compatible con Windows 10 y Windows 11; instala el controlador desde la página de descargas de Audient.`,
      it: `L'articolo di compatibilità di Audient include la ${model} nella gamma iD compatibile con Windows 10 e Windows 11; installa il driver dalla pagina download di Audient.`,
      ja: `Audient の互換性情報では、${model} は Windows 10・Windows 11 対応の iD シリーズに含まれています。ドライバーは Audient のダウンロードページからインストールしてください。`,
      nl: `Audients compatibiliteitsartikel rekent de ${model} tot de iD-reeks die compatibel is met Windows 10 en Windows 11; installeer de driver via Audients downloadpagina.`,
      pt: `O artigo de compatibilidade da Audient inclui a ${model} na linha iD compatível com Windows 10 e Windows 11; instale o driver pela página de downloads da Audient.`,
      tr: `Audient'ın uyumluluk makalesi ${model} modelini Windows 10 ve Windows 11 ile uyumlu iD serisi içinde sayıyor; sürücüyü Audient'ın indirme sayfasından kur.`,
    },
    source: AUDIENT_SRC,
    reported: '2026-11',
  };
}

function audientMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `According to Audient, the ${model} runs on macOS from 10.13.6 High Sierra up to Tahoe, on Intel and Apple silicon Macs alike.`,
      de: `Laut Audient läuft das ${model} unter macOS von 10.13.6 High Sierra bis Tahoe, auf Intel- und Apple-Silicon-Macs gleichermaßen.`,
      fr: `Selon Audient, l'${model} fonctionne sous macOS de 10.13.6 High Sierra jusqu'à Tahoe, sur Mac Intel comme sur Apple silicon.`,
      es: `Según Audient, la ${model} funciona en macOS desde 10.13.6 High Sierra hasta Tahoe, tanto en Mac con Intel como con Apple silicon.`,
      it: `Secondo Audient, la ${model} funziona su macOS da 10.13.6 High Sierra fino a Tahoe, sia sui Mac Intel sia su quelli Apple silicon.`,
      ja: `Audient によると、${model} は macOS 10.13.6 High Sierra から Tahoe まで、Intel Mac と Apple シリコン Mac のどちらでも動作します。`,
      nl: `Volgens Audient werkt de ${model} op macOS van 10.13.6 High Sierra tot en met Tahoe, op zowel Intel- als Apple silicon-Macs.`,
      pt: `Segundo a Audient, a ${model} funciona no macOS do 10.13.6 High Sierra até o Tahoe, tanto em Macs Intel quanto Apple silicon.`,
      tr: `Audient'a göre ${model}, Intel ve Apple silicon Mac'lerde macOS 10.13.6 High Sierra'dan Tahoe'ya kadar çalışıyor.`,
    },
    source: AUDIENT_SRC,
    reported: '2026-11',
  };
}

const id22W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Audient has ended production of the iD22 but names Windows 11 as its last officially supported Windows version, with a final driver update; get it from Audient\'s downloads page.',
    de: 'Audient hat das iD22 eingestellt, nennt aber Windows 11 als letzte offiziell unterstützte Windows-Version und liefert ein letztes Treiber-Update; es gibt es auf Audients Download-Seite.',
    fr: 'Audient a arrêté l\'iD22 mais cite Windows 11 comme dernière version de Windows officiellement prise en charge, avec une ultime mise à jour du pilote à récupérer sur la page de téléchargements d\'Audient.',
    es: 'Audient ha descatalogado la iD22, pero indica Windows 11 como la última versión de Windows con soporte oficial y publica una actualización final del controlador en su página de descargas.',
    it: 'Audient ha messo fuori produzione la iD22, ma indica Windows 11 come ultima versione di Windows supportata ufficialmente, con un aggiornamento finale del driver dalla pagina download di Audient.',
    ja: 'Audient は iD22 の生産を終了しましたが、Windows 11 を最後の正式対応 Windows とし、最終版ドライバーを提供しています。Audient のダウンロードページから入手してください。',
    nl: 'Audient is gestopt met de iD22, maar noemt Windows 11 als laatste officieel ondersteunde Windows-versie, met een laatste driverupdate via Audients downloadpagina.',
    pt: 'A Audient descontinuou a iD22, mas indica o Windows 11 como a última versão do Windows com suporte oficial, com uma atualização final do driver na página de downloads da Audient.',
    tr: 'Audient iD22\'nin üretimini sonlandırdı ancak Windows 11\'i resmi olarak desteklenen son Windows sürümü olarak gösteriyor ve son bir sürücü güncellemesi sunuyor; bunu Audient\'ın indirme sayfasından al.',
  },
  source: AUDIENT_EOL_SRC,
  reported: '2025-11',
};

const id22Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Audient says macOS Tahoe is the last macOS the end-of-life iD22 will officially support; no driver work is planned for later macOS releases.',
    de: 'Laut Audient ist macOS Tahoe das letzte macOS, das das ausgelaufene iD22 offiziell unterstützt; für spätere macOS-Versionen ist keine Treiberentwicklung geplant.',
    fr: 'Selon Audient, macOS Tahoe est le dernier macOS officiellement pris en charge par l\'iD22, en fin de vie ; aucun développement de pilote n\'est prévu pour les versions suivantes.',
    es: 'Audient indica que macOS Tahoe es el último macOS con soporte oficial para la iD22, ya descatalogada; no habrá desarrollo de controladores para versiones posteriores.',
    it: 'Secondo Audient, macOS Tahoe è l\'ultimo macOS supportato ufficialmente dalla iD22, ormai fuori produzione; non è previsto lo sviluppo di driver per le versioni successive.',
    ja: 'Audient によると、生産終了した iD22 が正式に対応する macOS は Tahoe が最後で、それ以降の macOS 向けドライバー開発は予定されていません。',
    nl: 'Volgens Audient is macOS Tahoe de laatste macOS die de uitgefaseerde iD22 officieel ondersteunt; voor latere macOS-versies komt geen driverontwikkeling meer.',
    pt: 'A Audient diz que o macOS Tahoe é o último macOS com suporte oficial para a iD22, já descontinuada; não haverá desenvolvimento de drivers para versões posteriores.',
    tr: 'Audient\'a göre üretimi sonlanan iD22\'yi resmi olarak destekleyen son macOS, Tahoe; sonraki macOS sürümleri için sürücü geliştirmesi planlanmıyor.',
  },
  source: AUDIENT_EOL_SRC,
  reported: '2025-11',
};

// ---------------------------------------------------------------- Logitech webcams

function logiW11(model: string, minWin: string, src: { label: string; url: string }, reported?: string): Report {
  const r: Report = {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Logitech's specifications for the ${model} list ${minWin} or later as compatible, which includes Windows 11; it works as a standard USB webcam.`,
      de: `Logitechs technische Daten zur ${model} nennen ${minWin} oder neuer als kompatibel, also auch Windows 11; sie arbeitet als normale USB-Webcam.`,
      fr: `Les caractéristiques de la ${model} chez Logitech indiquent ${minWin} ou ultérieur comme compatible, ce qui inclut Windows 11 ; elle fonctionne comme une webcam USB standard.`,
      es: `Las especificaciones de Logitech para la ${model} indican ${minWin} o posterior como compatible, lo que incluye Windows 11; funciona como una webcam USB estándar.`,
      it: `Le specifiche di Logitech per la ${model} indicano ${minWin} o successivo come compatibile, quindi anche Windows 11; funziona come una normale webcam USB.`,
      ja: `Logitech の ${model} の仕様では ${minWin} 以降が対応 OS とされており、Windows 11 も含まれます。標準的な USB ウェブカメラとして動作します。`,
      nl: `Logitechs specificaties van de ${model} noemen ${minWin} of nieuwer als compatibel, dus ook Windows 11; hij werkt als gewone USB-webcam.`,
      pt: `As especificações da Logitech para a ${model} indicam ${minWin} ou posterior como compatível, o que inclui o Windows 11; funciona como uma webcam USB padrão.`,
      tr: `Logitech'in ${model} teknik özellikleri ${minWin} ve üstünü uyumlu gösteriyor; bu Windows 11'i de kapsıyor. Standart bir USB web kamerası olarak çalışıyor.`,
    },
    source: src,
  };
  if (reported) r.reported = reported;
  return r;
}

function logiMac(model: string, minMac: string | null, src: { label: string; url: string }, reported?: string): Report {
  const r: Report = {
    system: 'macos', status: 'works',
    summary: minMac ? {
      en: `Logitech lists macOS ${minMac} or later as compatible for the ${model}, so it works on current Macs without an extra driver.`,
      de: `Logitech nennt für die ${model} macOS ${minMac} oder neuer als kompatibel; sie läuft also ohne zusätzlichen Treiber an aktuellen Macs.`,
      fr: `Logitech indique macOS ${minMac} ou ultérieur comme compatible pour la ${model} : elle fonctionne sur les Mac actuels sans pilote supplémentaire.`,
      es: `Logitech indica macOS ${minMac} o posterior como compatible para la ${model}, así que funciona en Mac actuales sin controlador adicional.`,
      it: `Logitech indica macOS ${minMac} o successivo come compatibile per la ${model}, quindi funziona sui Mac attuali senza driver aggiuntivi.`,
      ja: `Logitech は ${model} の対応 OS を macOS ${minMac} 以降としており、現行の Mac で追加のドライバーなしに使えます。`,
      nl: `Logitech noemt macOS ${minMac} of nieuwer als compatibel voor de ${model}, dus hij werkt zonder extra driver op huidige Macs.`,
      pt: `A Logitech indica macOS ${minMac} ou posterior como compatível para a ${model}, então funciona em Macs atuais sem driver adicional.`,
      tr: `Logitech, ${model} için macOS ${minMac} ve üstünü uyumlu gösteriyor; yani güncel Mac'lerde ek sürücü gerekmeden çalışıyor.`,
    } : {
      en: `Logitech's specifications list macOS among the compatible systems for the ${model}; as a standard USB webcam it needs no extra driver.`,
      de: `Logitechs technische Daten nennen macOS unter den kompatiblen Systemen für die ${model}; als normale USB-Webcam braucht sie keinen zusätzlichen Treiber.`,
      fr: `Les caractéristiques Logitech citent macOS parmi les systèmes compatibles pour la ${model} ; webcam USB standard, elle ne demande aucun pilote supplémentaire.`,
      es: `Las especificaciones de Logitech incluyen macOS entre los sistemas compatibles para la ${model}; como webcam USB estándar no necesita controlador adicional.`,
      it: `Le specifiche Logitech includono macOS tra i sistemi compatibili per la ${model}; come normale webcam USB non richiede driver aggiuntivi.`,
      ja: `Logitech の仕様では ${model} の対応 OS に macOS が含まれています。標準的な USB ウェブカメラなので追加のドライバーは不要です。`,
      nl: `Logitechs specificaties noemen macOS bij de compatibele systemen voor de ${model}; als gewone USB-webcam heeft hij geen extra driver nodig.`,
      pt: `As especificações da Logitech incluem o macOS entre os sistemas compatíveis para a ${model}; como webcam USB padrão, não precisa de driver adicional.`,
      tr: `Logitech'in teknik özellikleri ${model} için uyumlu sistemler arasında macOS'u sayıyor; standart bir USB web kamerası olduğundan ek sürücü gerekmiyor.`,
    },
    source: src,
  };
  if (reported) r.reported = reported;
  return r;
}

const BRIO500_SRC = { label: 'Logitech: BRIO 500 specifications', url: 'https://support.logi.com/hc/en-au/articles/8076748576663-Specification-BRIO-500' };
const BRIO101_SRC = { label: 'Logitech: Brio 101 specifications', url: 'https://support.logi.com/hc/en-us/articles/16131499767191-Specification-Brio-101' };
const C505E_SRC = { label: 'Logitech: C505e specifications', url: 'https://hub.sync.logitech.com/c505e/post/specifications---c505e-hd-webcam-NlzX5xP4EM9qu1O' };

// ---------------------------------------------------------------- Run

export const run20261218b: Device[] = [
  { slug: 'canon-pixma-mx477', type: 'printers', brand: 'Canon', model: 'PIXMA MX477', kind: INKJET_AIO, reports: [mx477W11, canonMacCups('PIXMA MX477')] },
  { slug: 'canon-pixma-e560', type: 'printers', brand: 'Canon', model: 'PIXMA E560', kind: INKJET_AIO, reports: [e560W11, canonMacCups('PIXMA E560')] },
  { slug: 'canon-pixma-ix6770', type: 'printers', brand: 'Canon', model: 'PIXMA iX6770', kind: INKJET_PRINTER, reports: [ix6770W11, canonMacCups('PIXMA iX6770')] },
  { slug: 'presonus-audiobox-ione', type: 'audio', brand: 'PreSonus', model: 'AudioBox iOne', kind: AUDIO_KIND, reports: [presonusW11('AudioBox iOne'), presonusMac('AudioBox iOne')] },
  { slug: 'presonus-studio-26c', type: 'audio', brand: 'PreSonus', model: 'Studio 26c', kind: AUDIO_KIND, reports: [presonusW11('Studio 26c'), presonusMac('Studio 26c')] },
  { slug: 'presonus-studio-68c', type: 'audio', brand: 'PreSonus', model: 'Studio 68c', kind: AUDIO_KIND, reports: [presonusW11('Studio 68c'), presonusMac('Studio 68c')] },
  { slug: 'audient-id22', type: 'audio', brand: 'Audient', model: 'iD22', kind: AUDIO_KIND, reports: [id22W11, id22Mac] },
  { slug: 'audient-id24', type: 'audio', brand: 'Audient', model: 'iD24', kind: AUDIO_KIND, reports: [audientW11('iD24'), audientMac('iD24')] },
  { slug: 'audient-id44', type: 'audio', brand: 'Audient', model: 'iD44', kind: AUDIO_KIND, reports: [audientW11('iD44 (MKI/MKII)'), audientMac('iD44 (MKI/MKII)')] },
  { slug: 'logitech-brio-500', type: 'webcams', brand: 'Logitech', model: 'Brio 500', kind: WEBCAM_KIND, reports: [logiW11('Brio 500', 'Windows 8', BRIO500_SRC), logiMac('Brio 500', '10.10', BRIO500_SRC)] },
  { slug: 'logitech-brio-101', type: 'webcams', brand: 'Logitech', model: 'Brio 101', kind: WEBCAM_KIND, reports: [logiW11('Brio 101', 'Windows 10', BRIO101_SRC), logiMac('Brio 101', '10.15', BRIO101_SRC)] },
  { slug: 'logitech-c505e', type: 'webcams', brand: 'Logitech', model: 'C505e', kind: WEBCAM_KIND, reports: [logiW11('C505e', 'Windows 10', C505E_SRC, '2024-10'), logiMac('C505e', null, C505E_SRC, '2024-10')] },
];

export const run20261218bExtra: Record<string, Report[]> = {
  'canon-pixma-e410': [e410W11],
  'canon-pixma-e470': [e470W11],
  'canon-pixma-mg2570': [mg2570W11],
  'canon-pixma-ip7270': [ip7270W11],
  'canon-pixma-mp287': [mp287W11],
};
