// Run 2026-12-22b: Canon PIXMA MG2570S (Windows 11 + macOS); Audient EVO 4 / EVO 8 / EVO 16 (Windows 11 + macOS);
// Steinberg UR24C / UR44C / UR816C / IXO22 (Windows 11 + macOS 26); HP LaserJet P1102 on macOS 26.2 (extra report).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, canonMacCups } from './devices-2026-12-13b';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver page)

const mg2570sW11 = canonAsiaW11('PIXMA MG2570S', 'MG2570S MP Drivers Ver.1.04', 'https://asia.canon/en/support/0100533327?model=PIXMA+MG2570S', '2024-10');
const mg3070W11: Report = {
  ...canonAsiaW11('PIXMA MG3070', 'MG3070S MP Drivers Ver.1.05', 'https://id.canon/en/support/0100761114', '2026-02'),
  source: { label: 'Canon Indonesia: MG3070S MP Drivers Ver.1.05 (PIXMA MG3070 / MG3070S / MG3077)', url: 'https://id.canon/en/support/0100761114' },
};

// ---------------------------------------------------------------- Audient EVO range (Audient support: EVO Range Compatibility)

const EVO_SRC = { label: 'Audient: EVO Range Compatibility', url: 'https://support.audient.com/hc/en-us/articles/7956519800852-EVO-Range-Compatibility' };

function evoW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Audient's EVO compatibility page lists Windows 10 and Windows 11 for the ${model}; use the latest driver from Audient's own downloads page.`,
      de: `Audients EVO-Kompatibilitätsseite nennt Windows 10 und Windows 11 für das ${model}; verwende den neuesten Treiber von Audients eigener Download-Seite.`,
      fr: `La page de compatibilité EVO d'Audient cite Windows 10 et Windows 11 pour l'${model} ; utilisez le pilote le plus récent depuis la page de téléchargements d'Audient.`,
      es: `La página de compatibilidad de EVO de Audient indica Windows 10 y Windows 11 para la ${model}; usa el controlador más reciente de la página de descargas de Audient.`,
      it: `La pagina di compatibilità EVO di Audient indica Windows 10 e Windows 11 per la ${model}; usa il driver più recente dalla pagina download di Audient.`,
      ja: `Audient の EVO 対応表では、${model} は Windows 10 と Windows 11 に対応しています。ドライバーは Audient のダウンロードページから最新版を入れてください。`,
      nl: `Audients EVO-compatibiliteitspagina noemt Windows 10 en Windows 11 voor de ${model}; gebruik de nieuwste driver van Audients eigen downloadpagina.`,
      pt: `A página de compatibilidade da linha EVO da Audient indica Windows 10 e Windows 11 para a ${model}; use o driver mais recente da página de downloads da Audient.`,
      tr: `Audient'in EVO uyumluluk sayfası ${model} için Windows 10 ve Windows 11'i listeliyor; Audient'in kendi indirme sayfasındaki en güncel sürücüyü kullan.`,
    },
    source: EVO_SRC,
    reported: '2026-12',
  };
}

function evoMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Audient lists the ${model} as compatible with macOS 10.13.6 High Sierra through macOS 15 Sequoia on Intel and Apple silicon Macs; newer macOS versions are not yet named on that page.`,
      de: `Audient führt das ${model} als kompatibel mit macOS 10.13.6 High Sierra bis macOS 15 Sequoia auf Macs mit Intel und Apple Silicon; neuere macOS-Versionen nennt die Seite noch nicht.`,
      fr: `Audient indique l'${model} comme compatible de macOS 10.13.6 High Sierra à macOS 15 Sequoia sur Mac Intel et Apple silicon ; les versions plus récentes de macOS n'y figurent pas encore.`,
      es: `Audient indica que la ${model} es compatible desde macOS 10.13.6 High Sierra hasta macOS 15 Sequoia en Mac con Intel y Apple silicon; las versiones más nuevas de macOS aún no aparecen en esa página.`,
      it: `Audient indica la ${model} come compatibile da macOS 10.13.6 High Sierra a macOS 15 Sequoia su Mac Intel e Apple silicon; le versioni di macOS più recenti non sono ancora citate in quella pagina.`,
      ja: `Audient は ${model} を Intel／Apple シリコン搭載 Mac の macOS 10.13.6 High Sierra〜macOS 15 Sequoia で対応としています。それより新しい macOS はまだ記載されていません。`,
      nl: `Audient noemt de ${model} compatibel met macOS 10.13.6 High Sierra tot en met macOS 15 Sequoia op Macs met Intel en Apple silicon; nieuwere macOS-versies staan nog niet op die pagina.`,
      pt: `A Audient lista a ${model} como compatível do macOS 10.13.6 High Sierra ao macOS 15 Sequoia em Macs Intel e Apple silicon; versões mais novas do macOS ainda não aparecem nessa página.`,
      tr: `Audient, ${model} cihazını Intel ve Apple Silicon işlemcili Mac'lerde macOS 10.13.6 High Sierra'dan macOS 15 Sequoia'ya kadar uyumlu gösteriyor; daha yeni macOS sürümleri o sayfada henüz yer almıyor.`,
    },
    source: EVO_SRC,
    reported: '2026-12',
  };
}

// ---------------------------------------------------------------- Steinberg (Windows 11 and macOS Tahoe compatibility tables)

const STEINBERG_W11 = { label: 'Steinberg: Windows 11 product compatibility', url: 'https://www.steinberg.help/r/windows-11-product-compatibility' };
const STEINBERG_TAHOE = { label: 'Steinberg: macOS Tahoe product compatibility', url: 'https://www.steinberg.help/r/macos-tahoe-steinberg-product-compatibility' };

export function urW11(model: string, ver: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Steinberg's Windows 11 compatibility table marks the ${model} as compatible (version ${ver} listed); install the current driver from Steinberg's UR downloads page.`,
      de: `Steinbergs Windows-11-Kompatibilitätstabelle führt das ${model} als kompatibel (angegebene Version ${ver}); installiere den aktuellen Treiber von Steinbergs Download-Seite.`,
      fr: `Le tableau de compatibilité Windows 11 de Steinberg indique l'${model} comme compatible (version ${ver} indiquée) ; installez le pilote actuel depuis la page de téléchargements de Steinberg.`,
      es: `La tabla de compatibilidad con Windows 11 de Steinberg marca la ${model} como compatible (versión ${ver} indicada); instala el controlador actual desde la página de descargas de Steinberg.`,
      it: `La tabella di compatibilità con Windows 11 di Steinberg indica l'${model} come compatibile (versione ${ver} indicata); installa il driver attuale dalla pagina download di Steinberg.`,
      ja: `Steinberg の Windows 11 対応表では、${model} は「対応」（記載バージョン ${ver}）とされています。ドライバーは Steinberg のダウンロードページから最新版を入れてください。`,
      nl: `Steinbergs Windows 11-compatibiliteitstabel noemt de ${model} compatibel (vermelde versie ${ver}); installeer de actuele driver via de downloadpagina van Steinberg.`,
      pt: `A tabela de compatibilidade com Windows 11 da Steinberg marca a ${model} como compatível (versão ${ver} indicada); instale o driver atual pela página de downloads da Steinberg.`,
      tr: `Steinberg'in Windows 11 uyumluluk tablosu ${model} modelini uyumlu gösteriyor (belirtilen sürüm ${ver}); güncel sürücüyü Steinberg'in indirme sayfasından kur.`,
    },
    source: STEINBERG_W11,
    reported: '2024-01',
  };
}

export function urMac(model: string, driver: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Steinberg rates the ${model} as compatible with macOS 26 Tahoe on Intel Macs and native on Apple silicon, with Yamaha Steinberg USB Driver ${driver}.`,
      de: `Steinberg stuft das ${model} unter macOS 26 Tahoe auf Intel-Macs als kompatibel und auf Apple Silicon als nativ ein, mit dem Yamaha Steinberg USB Driver ${driver}.`,
      fr: `Steinberg classe l'${model} comme compatible avec macOS 26 Tahoe sur les Mac Intel et native sur Apple silicon, avec le Yamaha Steinberg USB Driver ${driver}.`,
      es: `Steinberg considera la ${model} compatible con macOS 26 Tahoe en Mac con Intel y nativa en Apple silicon, con el Yamaha Steinberg USB Driver ${driver}.`,
      it: `Steinberg classifica l'${model} come compatibile con macOS 26 Tahoe sui Mac Intel e nativa su Apple silicon, con lo Yamaha Steinberg USB Driver ${driver}.`,
      ja: `Steinberg は ${model} を、Yamaha Steinberg USB Driver ${driver} 使用時に macOS 26 Tahoe の Intel Mac で「対応」、Apple シリコンで「ネイティブ対応」としています。`,
      nl: `Steinberg beoordeelt de ${model} als compatibel met macOS 26 Tahoe op Intel-Macs en native op Apple silicon, met Yamaha Steinberg USB Driver ${driver}.`,
      pt: `A Steinberg classifica a ${model} como compatível com o macOS 26 Tahoe em Macs Intel e nativa em Apple silicon, com o Yamaha Steinberg USB Driver ${driver}.`,
      tr: `Steinberg, ${model} modelini Yamaha Steinberg USB Driver ${driver} ile macOS 26 Tahoe'da Intel Mac'lerde uyumlu, Apple Silicon'da yerel (native) olarak değerlendiriyor.`,
    },
    source: STEINBERG_TAHOE,
    reported: '2026-07',
  };
}

// ---------------------------------------------------------------- HP LaserJet P1102, macOS 26.2 (HP Community)

const p1102Mac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'A user could not add the LaserJet P1102 on macOS 26.2 Tahoe, where the AirPrint option used on 26.1 no longer appeared, and an HP community expert replied that HP does not list macOS 26.2 as supported for this printer.',
    de: 'Ein Nutzer konnte den LaserJet P1102 unter macOS 26.2 Tahoe nicht hinzufügen, weil die unter 26.1 genutzte AirPrint-Option fehlte; ein HP-Community-Experte antwortete, dass HP macOS 26.2 für diesen Drucker nicht als unterstützt führt.',
    fr: 'Un utilisateur n\'a pas pu ajouter la LaserJet P1102 sous macOS 26.2 Tahoe, l\'option AirPrint utilisée sous 26.1 n\'apparaissant plus, et un expert de la communauté HP a répondu que HP ne liste pas macOS 26.2 comme pris en charge pour cette imprimante.',
    es: 'Un usuario no pudo añadir la LaserJet P1102 en macOS 26.2 Tahoe, donde ya no aparecía la opción AirPrint usada en 26.1, y un experto de la comunidad de HP respondió que HP no incluye macOS 26.2 como compatible para esta impresora.',
    it: 'Un utente non è riuscito ad aggiungere la LaserJet P1102 su macOS 26.2 Tahoe, dove l\'opzione AirPrint usata con la 26.1 non compariva più, e un esperto della community HP ha risposto che HP non elenca macOS 26.2 come supportato per questa stampante.',
    ja: 'macOS 26.2 Tahoe では 26.1 で使えた AirPrint の選択肢が表示されず、LaserJet P1102 を追加できなかったという報告があり、HP コミュニティの担当者は HP がこのプリンターで macOS 26.2 を対応 OS としていないと回答しています。',
    nl: 'Een gebruiker kon de LaserJet P1102 niet toevoegen op macOS 26.2 Tahoe, omdat de AirPrint-optie van 26.1 niet meer verscheen, en een HP-communityexpert antwoordde dat HP macOS 26.2 voor deze printer niet als ondersteund vermeldt.',
    pt: 'Um usuário não conseguiu adicionar a LaserJet P1102 no macOS 26.2 Tahoe, onde a opção AirPrint usada no 26.1 não aparecia mais, e um especialista da comunidade HP respondeu que a HP não lista o macOS 26.2 como suportado para essa impressora.',
    tr: 'Bir kullanıcı LaserJet P1102\'yi macOS 26.2 Tahoe\'da ekleyemedi, çünkü 26.1\'de kullanılan AirPrint seçeneği artık görünmüyordu; bir HP topluluk uzmanı da HP\'nin bu yazıcı için macOS 26.2\'yi desteklenen sürümler arasında göstermediğini yazdı.',
  },
  source: { label: 'HP Community: P1102 MacOS Tahoe 26.2', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/P1102-MacOS-Tahoe-26-2/m-p/9583270' },
};

// ---------------------------------------------------------------- Run

export const run20261222b: Device[] = [
  { slug: 'canon-pixma-mg2570s', type: 'printers', brand: 'Canon', model: 'PIXMA MG2570S', kind: INKJET_AIO, reports: [mg2570sW11, canonMacCups('PIXMA MG2570S')] },
  { slug: 'audient-evo-4', type: 'audio', brand: 'Audient', model: 'EVO 4', kind: AUDIO_KIND, reports: [evoW11('EVO 4'), evoMac('EVO 4')] },
  { slug: 'audient-evo-8', type: 'audio', brand: 'Audient', model: 'EVO 8', kind: AUDIO_KIND, reports: [evoW11('EVO 8'), evoMac('EVO 8')] },
  { slug: 'audient-evo-16', type: 'audio', brand: 'Audient', model: 'EVO 16', kind: AUDIO_KIND, reports: [evoW11('EVO 16'), evoMac('EVO 16')] },
  { slug: 'steinberg-ur24c', type: 'audio', brand: 'Steinberg', model: 'UR24C', kind: AUDIO_KIND, reports: [urW11('UR24C', '1.5.0'), urMac('UR24C', '4.1.0')] },
  { slug: 'steinberg-ur44c', type: 'audio', brand: 'Steinberg', model: 'UR44C', kind: AUDIO_KIND, reports: [urW11('UR44C', '1.5.0'), urMac('UR44C', '4.1.0')] },
  { slug: 'steinberg-ur816c', type: 'audio', brand: 'Steinberg', model: 'UR816C', kind: AUDIO_KIND, reports: [urW11('UR816C', '1.5.0'), urMac('UR816C', '4.1.0')] },
  { slug: 'steinberg-ixo22', type: 'audio', brand: 'Steinberg', model: 'IXO22', kind: AUDIO_KIND, reports: [urW11('IXO22', '2.1.6'), urMac('IXO22', '3.1.7')] },
];

export const run20261222bExtra: Record<string, Report[]> = {
  'hp-laserjet-professional-p1102': [p1102Mac],
};
