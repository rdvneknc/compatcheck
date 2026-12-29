// Run 2026-12-26a: Canon i-SENSYS MF4570dn / MF4870dn, imageCLASS MF242dw / MF236n / MF269dw and i-SENSYS LBP6030
// (Canon Japan Windows 11 and macOS 26 Tahoe download pages); Native Instruments Traktor Audio 10
// (NI Windows 11 table + macOS 26 Tahoe statement); Focusrite Scarlett 8i6 / 18i8 / 18i20 (1st Gen)
// (Focusrite Windows and macOS compatibility pages, both updated 2026-12-24), plus a corrected macOS
// report for the existing Scarlett 6i6 (1st Gen).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { LASER_AIO } from './devices-2026-12-16b';
import { LASER } from './devices-2026-12-15a';
import { niHardwareW11 } from './devices-2026-12-20b';
import { canonJpW11, canonJpTahoe, canonJpTahoeListed, niTahoe } from './devices-2026-12-25b';

// ---------------------------------------------------------------- Canon Japan, Windows 11

/** Windows 11 software page opened; driver named, bitness not stated. */
function canonJpW11Drv(model: string, driver: string, url: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Canon Japan's Windows 11 software page for the ${model} offers the ${driver} together with the MF Toolbox scan utility, so install them from Canon's support site.`,
      de: `Canon Japans Windows-11-Softwareseite für den ${model} bietet die ${driver} samt Scan-Programm MF Toolbox an; installiere sie von Canons Support-Website.`,
      fr: `La page logiciels Windows 11 de Canon Japon pour la ${model} propose les ${driver} ainsi que l'utilitaire de numérisation MF Toolbox : installez-les depuis le site d'assistance Canon.`,
      es: `La página de software para Windows 11 de Canon Japón para la ${model} ofrece los ${driver} junto con la utilidad de escaneo MF Toolbox; instálalos desde el sitio de soporte de Canon.`,
      it: `La pagina software per Windows 11 di Canon Giappone per la ${model} offre i ${driver} insieme all'utilità di scansione MF Toolbox: installali dal sito di supporto Canon.`,
      ja: `キヤノン（日本）の ${model} 向け Windows 11 ソフトウエアページには、${driver} とスキャン用の MF Toolbox が用意されています。キヤノンのサポートサイトからインストールしてください。`,
      nl: `De Windows 11-softwarepagina van Canon Japan voor de ${model} biedt de ${driver} plus het scanprogramma MF Toolbox; installeer ze via Canons supportsite.`,
      pt: `A página de software para Windows 11 da Canon Japão para a ${model} oferece os ${driver} junto com o utilitário de digitalização MF Toolbox; instale-os pelo site de suporte da Canon.`,
      tr: `Canon Japonya'nın ${model} için Windows 11 yazılım sayfası ${driver} paketini ve MF Toolbox tarama aracını sunuyor; bunları Canon'un destek sitesinden kur.`,
    },
    source: { label: `Canon Japan: ${model} Windows 11 software`, url },
  };
}

/** Model's OS list opened; Windows 11 listed among systems with Canon software. */
export function canonJpW11Listed(model: string, url: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Canon Japan's software page for the ${model} lists Windows 11 among the systems Canon provides drivers for, so take the Windows 11 driver from Canon's support site.`,
      de: `Canon Japans Softwareseite für den ${model} führt Windows 11 unter den Systemen, für die Canon Treiber anbietet; hole den Windows-11-Treiber von Canons Support-Website.`,
      fr: `La page logiciels de Canon Japon pour la ${model} cite Windows 11 parmi les systèmes pour lesquels Canon fournit des pilotes : prenez le pilote Windows 11 sur le site d'assistance Canon.`,
      es: `La página de software de Canon Japón para la ${model} incluye Windows 11 entre los sistemas para los que Canon ofrece controladores; descarga el controlador para Windows 11 desde el sitio de soporte de Canon.`,
      it: `La pagina software di Canon Giappone per la ${model} include Windows 11 tra i sistemi per cui Canon fornisce driver: scarica il driver per Windows 11 dal sito di supporto Canon.`,
      ja: `キヤノン（日本）の ${model} ソフトウエアページでは、ドライバー提供 OS の一覧に Windows 11 が含まれています。Windows 11 用ドライバーはキヤノンのサポートサイトから入手してください。`,
      nl: `De softwarepagina van Canon Japan voor de ${model} noemt Windows 11 bij de systemen waarvoor Canon drivers levert; haal de Windows 11-driver via Canons supportsite.`,
      pt: `A página de software da Canon Japão para a ${model} inclui o Windows 11 entre os sistemas para os quais a Canon oferece drivers; baixe o driver para Windows 11 no site de suporte da Canon.`,
      tr: `Canon Japonya'nın ${model} yazılım sayfası, Canon'un sürücü sunduğu sistemler arasında Windows 11'i gösteriyor; Windows 11 sürücüsünü Canon'un destek sitesinden al.`,
    },
    source: { label: `Canon Japan: ${model} software by OS`, url },
  };
}

// ---------------------------------------------------------------- Focusrite Scarlett 1st Gen

const FOCUSRITE_WIN = { label: 'Focusrite: Windows compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/14369604878738' };
const FOCUSRITE_MAC = { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754' };

export function scarlett1W11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Focusrite's Windows compatibility table marks the ${model} as compatible with Windows 11 on Intel/AMD and ARM64 PCs; after installing the Focusrite driver, Scarlett MixControl sits in C:\\Program Files\\Focusrite\\Drivers\\smc.`,
      de: `Focusrites Windows-Kompatibilitätstabelle führt das ${model} unter Windows 11 auf Intel/AMD- und ARM64-PCs als kompatibel; nach der Installation des Focusrite-Treibers liegt Scarlett MixControl in C:\\Program Files\\Focusrite\\Drivers\\smc.`,
      fr: `Le tableau de compatibilité Windows de Focusrite indique la ${model} comme compatible avec Windows 11 sur PC Intel/AMD et ARM64 ; une fois le pilote Focusrite installé, Scarlett MixControl se trouve dans C:\\Program Files\\Focusrite\\Drivers\\smc.`,
      es: `La tabla de compatibilidad con Windows de Focusrite marca la ${model} como compatible con Windows 11 en PC Intel/AMD y ARM64; tras instalar el controlador de Focusrite, Scarlett MixControl está en C:\\Program Files\\Focusrite\\Drivers\\smc.`,
      it: `La tabella di compatibilità Windows di Focusrite indica la ${model} come compatibile con Windows 11 su PC Intel/AMD e ARM64; dopo aver installato il driver Focusrite, Scarlett MixControl si trova in C:\\Program Files\\Focusrite\\Drivers\\smc.`,
      ja: `Focusrite の Windows 対応表では、${model} は Intel/AMD と ARM64 の Windows 11 で「対応」とされています。Focusrite ドライバーをインストールすると、Scarlett MixControl は C:\\Program Files\\Focusrite\\Drivers\\smc にあります。`,
      nl: `Focusrites Windows-compatibiliteitstabel noemt de ${model} compatibel met Windows 11 op Intel/AMD- en ARM64-pc's; na installatie van de Focusrite-driver staat Scarlett MixControl in C:\\Program Files\\Focusrite\\Drivers\\smc.`,
      pt: `A tabela de compatibilidade com Windows da Focusrite marca a ${model} como compatível com o Windows 11 em PCs Intel/AMD e ARM64; depois de instalar o driver da Focusrite, o Scarlett MixControl fica em C:\\Program Files\\Focusrite\\Drivers\\smc.`,
      tr: `Focusrite'ın Windows uyumluluk tablosu ${model} modelini Intel/AMD ve ARM64 bilgisayarlarda Windows 11 ile uyumlu gösteriyor; Focusrite sürücüsü kurulduktan sonra Scarlett MixControl C:\\Program Files\\Focusrite\\Drivers\\smc klasöründe bulunuyor.`,
    },
    source: FOCUSRITE_WIN,
    reported: '2026-12',
  };
}

/** 6i6 / 18i8 / 18i20 (1st Gen): audio works on Tahoe, Scarlett MixControl does not. */
function scarlett1TahoePartial(model: string): Report {
  return {
    system: 'macos', status: 'partial',
    summary: {
      en: `Focusrite rates the ${model} as partially compatible with macOS 26 Tahoe on Intel and Apple silicon: it still works as an audio interface, but Scarlett MixControl no longer runs on Tahoe or later.`,
      de: `Focusrite stuft das ${model} unter macOS 26 Tahoe auf Intel und Apple Silicon als teilweise kompatibel ein: Als Audio-Interface funktioniert es weiter, Scarlett MixControl läuft unter Tahoe und neuer aber nicht mehr.`,
      fr: `Focusrite juge la ${model} partiellement compatible avec macOS 26 Tahoe sur Intel et Apple silicon : elle fonctionne toujours comme interface audio, mais Scarlett MixControl ne tourne plus sous Tahoe et versions ultérieures.`,
      es: `Focusrite considera la ${model} parcialmente compatible con macOS 26 Tahoe en Intel y Apple silicon: sigue funcionando como interfaz de audio, pero Scarlett MixControl ya no funciona en Tahoe ni posteriores.`,
      it: `Focusrite valuta la ${model} parzialmente compatibile con macOS 26 Tahoe su Intel e Apple silicon: funziona ancora come interfaccia audio, ma Scarlett MixControl non funziona più su Tahoe e successivi.`,
      ja: `Focusrite は ${model} を Intel・Apple シリコンの macOS 26 Tahoe で「一部対応」としています。オーディオインターフェースとしては使えますが、Scarlett MixControl は Tahoe 以降で動作しません。`,
      nl: `Focusrite noemt de ${model} gedeeltelijk compatibel met macOS 26 Tahoe op Intel en Apple silicon: als audio-interface werkt hij nog, maar Scarlett MixControl draait niet meer op Tahoe en nieuwer.`,
      pt: `A Focusrite classifica a ${model} como parcialmente compatível com o macOS 26 Tahoe em Intel e Apple silicon: ela ainda funciona como interface de áudio, mas o Scarlett MixControl não roda mais no Tahoe ou posterior.`,
      tr: `Focusrite, ${model} modelini Intel ve Apple silicon'da macOS 26 Tahoe ile kısmen uyumlu gösteriyor: ses kartı olarak çalışmaya devam ediyor, ancak Scarlett MixControl Tahoe ve sonrasında artık çalışmıyor.`,
    },
    source: FOCUSRITE_MAC,
    reported: '2026-12',
  };
}

const scarlett8i6Tahoe: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: 'Focusrite lists the Scarlett 8i6 (1st Gen) as only partially compatible on every macOS version it covers, warning that an invalid clock source can cause odd behaviour, and Scarlett MixControl does not run on macOS 26 Tahoe.',
    de: 'Focusrite führt das Scarlett 8i6 (1st Gen) auf allen genannten macOS-Versionen nur als teilweise kompatibel, warnt, dass eine ungültige Clock-Quelle zu seltsamem Verhalten führen kann, und Scarlett MixControl läuft unter macOS 26 Tahoe nicht.',
    fr: 'Focusrite n\'indique la Scarlett 8i6 (1st Gen) que partiellement compatible sur toutes les versions de macOS couvertes, prévient qu\'une source d\'horloge invalide peut provoquer un comportement étrange, et Scarlett MixControl ne fonctionne pas sous macOS 26 Tahoe.',
    es: 'Focusrite indica la Scarlett 8i6 (1st Gen) solo como parcialmente compatible en todas las versiones de macOS que cubre, advierte que una fuente de reloj no válida puede causar un comportamiento extraño, y Scarlett MixControl no funciona en macOS 26 Tahoe.',
    it: 'Focusrite indica la Scarlett 8i6 (1st Gen) solo come parzialmente compatibile su tutte le versioni di macOS considerate, avverte che una sorgente di clock non valida può causare comportamenti anomali, e Scarlett MixControl non funziona su macOS 26 Tahoe.',
    ja: 'Focusrite は Scarlett 8i6（1st Gen）を掲載しているすべての macOS で「一部対応」としており、無効なクロックソースを選ぶと予期しない動作になると警告しています。また Scarlett MixControl は macOS 26 Tahoe で動作しません。',
    nl: 'Focusrite noemt de Scarlett 8i6 (1st Gen) op alle vermelde macOS-versies slechts gedeeltelijk compatibel, waarschuwt dat een ongeldige klokbron vreemd gedrag kan geven, en Scarlett MixControl draait niet op macOS 26 Tahoe.',
    pt: 'A Focusrite indica a Scarlett 8i6 (1st Gen) apenas como parcialmente compatível em todas as versões do macOS listadas, alerta que uma fonte de clock inválida pode causar comportamento estranho, e o Scarlett MixControl não roda no macOS 26 Tahoe.',
    tr: 'Focusrite, Scarlett 8i6 (1st Gen) modelini listelediği tüm macOS sürümlerinde yalnızca kısmen uyumlu gösteriyor, geçersiz bir saat kaynağının tuhaf davranışlara yol açabileceği uyarısını yapıyor; Scarlett MixControl da macOS 26 Tahoe\'da çalışmıyor.',
  },
  source: FOCUSRITE_MAC,
  reported: '2026-12',
};

// ---------------------------------------------------------------- Run

const MF4570_DRV = 'MF4580dn/MF4570dn MF Drivers Ver. 20.31';
const MF4870_DRV = 'MF4890dw/4870dn/4830d/4820d MF Drivers Ver. 20.90';

export const run20261226a: Device[] = [
  {
    slug: 'canon-i-sensys-mf4570dn', type: 'printers', brand: 'Canon', model: 'i-SENSYS MF4570dn', kind: LASER_AIO,
    reports: [
      canonJpW11('i-SENSYS MF4570dn', MF4570_DRV, 'https://canon.jp/support/software/os/select?os=159&pr=3068'),
      canonJpTahoe('i-SENSYS MF4570dn', 'https://canon.jp/support/software/os/select?os=170&pr=3068'),
    ],
  },
  {
    slug: 'canon-i-sensys-mf4870dn', type: 'printers', brand: 'Canon', model: 'i-SENSYS MF4870dn', kind: LASER_AIO,
    reports: [
      canonJpW11Drv('i-SENSYS MF4870dn', MF4870_DRV, 'https://canon.jp/support/software/os/select?os=159&pr=3366'),
      canonJpTahoe('i-SENSYS MF4870dn', 'https://canon.jp/support/software/os/select?os=170&pr=3366'),
    ],
  },
  {
    slug: 'canon-imageclass-mf242dw', type: 'printers', brand: 'Canon', model: 'imageCLASS MF242dw', kind: LASER_AIO,
    reports: [
      canonJpW11Listed('imageCLASS MF242dw', 'https://canon.jp/support/software/os?pr=4543'),
      canonJpTahoe('imageCLASS MF242dw', 'https://canon.jp/support/software/os/select?os=170&pr=4543'),
    ],
  },
  {
    slug: 'canon-imageclass-mf236n', type: 'printers', brand: 'Canon', model: 'imageCLASS MF236n', kind: LASER_AIO,
    reports: [
      canonJpW11Listed('imageCLASS MF236n', 'https://canon.jp/support/software/os?pr=4544'),
      canonJpTahoeListed('imageCLASS MF236n', 'https://canon.jp/support/software/os?pr=4544'),
    ],
  },
  {
    slug: 'canon-imageclass-mf269dw', type: 'printers', brand: 'Canon', model: 'imageCLASS MF269dw', kind: LASER_AIO,
    reports: [
      canonJpW11Listed('imageCLASS MF269dw', 'https://canon.jp/support/software/os?pr=5082'),
      canonJpTahoeListed('imageCLASS MF269dw', 'https://canon.jp/support/software/os?pr=5082'),
    ],
  },
  {
    slug: 'canon-i-sensys-lbp6030', type: 'printers', brand: 'Canon', model: 'i-SENSYS LBP6030', kind: LASER,
    reports: [
      canonJpW11Listed('i-SENSYS LBP6030', 'https://canon.jp/support/software/os?pr=3652'),
      canonJpTahoeListed('i-SENSYS LBP6030', 'https://canon.jp/support/software/os?pr=3652'),
    ],
  },
  { slug: 'native-instruments-traktor-audio-10', type: 'audio', brand: 'Native Instruments', model: 'Traktor Audio 10', kind: AUDIO_KIND, reports: [niHardwareW11('Traktor Audio 10'), niTahoe('Traktor Audio 10')] },
  { slug: 'focusrite-scarlett-8i6-1st-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 8i6 (1st Gen)', kind: AUDIO_KIND, reports: [scarlett1W11('Scarlett 8i6 (1st Gen)'), scarlett8i6Tahoe] },
  { slug: 'focusrite-scarlett-18i8-1st-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i8 (1st Gen)', kind: AUDIO_KIND, reports: [scarlett1W11('Scarlett 18i8 (1st Gen)'), scarlett1TahoePartial('Scarlett 18i8 (1st Gen)')] },
  { slug: 'focusrite-scarlett-18i20-1st-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i20 (1st Gen)', kind: AUDIO_KIND, reports: [scarlett1W11('Scarlett 18i20 (1st Gen)'), scarlett1TahoePartial('Scarlett 18i20 (1st Gen)')] },
];

/** Replaces the older macOS report of the Scarlett 6i6 (1st Gen) (removed from devices-2026-12-14b.ts). */
export const run20261226aExtra: Record<string, Report[]> = {
  'focusrite-scarlett-6i6-1st-gen': [scarlett1TahoePartial('Scarlett 6i6 (1st Gen)')],
};
