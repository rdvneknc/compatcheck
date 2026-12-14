// Run 2026-12-14a: Canon PIXMA G2000 / G3000 / MG3670 / G1010 on macOS (Canon Asia's macOS list),
// four more Epson ink-tank printers on Windows 11 (Epson's official list),
// Steinberg UR12 / UR22C / UR242 / UR44 (Steinberg's Windows 11 and macOS Tahoe tables),
// and HP LaserJet Pro P1106 on macOS Tahoe (HP Community).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND, canonMacCups, canonMacUnsupported, canonPixma, epsonInkTank } from './devices-2026-12-13b';

const INKJET_PRINTER: Localized<string> = { en: 'Inkjet printer', de: 'Tintenstrahldrucker', fr: 'Imprimante jet d\'encre', es: 'Impresora de inyección de tinta', it: 'Stampante a getto d\'inchiostro', ja: 'インクジェットプリンター', nl: 'Inkjetprinter', pt: 'Impressora jato de tinta', tr: 'Mürekkep püskürtmeli yazıcı' };
const LASER_PRINTER: Localized<string> = { en: 'Laser printer', de: 'Laserdrucker', fr: 'Imprimante laser', es: 'Impresora láser', it: 'Stampante laser', ja: 'レーザープリンター', nl: 'Laserprinter', pt: 'Impressora a laser', tr: 'Lazer yazıcı' };

// ---------------------------------------------------------------- Steinberg (official compatibility tables)

const STEINBERG_W11 = { label: 'Steinberg: Windows 11 product compatibility', url: 'https://helpcenter.steinberg.de/hc/en-us/articles/4407350910866-Windows-11-product-compatibility' };
const STEINBERG_TAHOE = { label: 'Steinberg: macOS Tahoe product compatibility', url: 'https://helpcenter.steinberg.de/hc/en-us/articles/32601471585810-macOS-Tahoe-Steinberg-Product-Compatibility' };

function steinbergW11(model: string, version: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Steinberg's Windows 11 compatibility table lists the ${model} as compatible with version ${version} of its software, so install that version or newer from the ${model} downloads on Steinberg's site.`,
      de: `Steinbergs Windows-11-Kompatibilitätstabelle führt das ${model} mit Version ${version} der zugehörigen Software als kompatibel; installiere diese oder eine neuere Version aus den ${model}-Downloads auf Steinbergs Website.`,
      fr: `Le tableau de compatibilité Windows 11 de Steinberg indique l'${model} comme compatible avec la version ${version} de son logiciel : installez cette version ou une plus récente depuis les téléchargements ${model} du site de Steinberg.`,
      es: `La tabla de compatibilidad con Windows 11 de Steinberg indica que la ${model} es compatible con la versión ${version} de su software, así que instala esa versión o una más reciente desde las descargas de la ${model} en la web de Steinberg.`,
      it: `La tabella di compatibilità con Windows 11 di Steinberg indica l'${model} come compatibile con la versione ${version} del relativo software: installa quella versione o una più recente dai download dell'${model} sul sito di Steinberg.`,
      ja: `Steinberg の Windows 11 対応表では、${model} はソフトウェアのバージョン ${version} で「対応」とされています。Steinberg のサイトの ${model} ダウンロードから、このバージョン以降をインストールしてください。`,
      nl: `Steinbergs Windows 11-compatibiliteitstabel noemt de ${model} compatibel met versie ${version} van de bijbehorende software; installeer die versie of nieuwer via de ${model}-downloads op de site van Steinberg.`,
      pt: `A tabela de compatibilidade com Windows 11 da Steinberg lista a ${model} como compatível com a versão ${version} do seu software, então instale essa versão ou mais recente a partir dos downloads da ${model} no site da Steinberg.`,
      tr: `Steinberg'in Windows 11 uyumluluk tablosu ${model} modelini yazılımının ${version} sürümüyle uyumlu gösteriyor; bu sürümü veya daha yenisini Steinberg'in sitesindeki ${model} indirmelerinden kur.`,
    },
    source: STEINBERG_W11,
    reported: '2024-01',
  };
}

function steinbergTahoe(model: string, version: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Steinberg rates the ${model} as compatible with macOS 26 Tahoe on Intel Macs and native on Apple silicon, with version ${version} of its software.`,
      de: `Steinberg stuft das ${model} unter macOS 26 Tahoe auf Intel-Macs als kompatibel und auf Apple Silicon als nativ ein, mit Version ${version} der zugehörigen Software.`,
      fr: `Steinberg classe l'${model} comme compatible avec macOS 26 Tahoe sur les Mac Intel et native sur Apple silicon, avec la version ${version} de son logiciel.`,
      es: `Steinberg considera la ${model} compatible con macOS 26 Tahoe en Mac con Intel y nativa en Apple silicon, con la versión ${version} de su software.`,
      it: `Steinberg classifica l'${model} come compatibile con macOS 26 Tahoe sui Mac Intel e nativa su Apple silicon, con la versione ${version} del relativo software.`,
      ja: `Steinberg は ${model} を、ソフトウェアのバージョン ${version} 使用時に macOS 26 Tahoe の Intel Mac で「対応」、Apple シリコンで「ネイティブ対応」としています。`,
      nl: `Steinberg beoordeelt de ${model} als compatibel met macOS 26 Tahoe op Intel-Macs en native op Apple silicon, met versie ${version} van de bijbehorende software.`,
      pt: `A Steinberg classifica a ${model} como compatível com o macOS 26 Tahoe em Macs Intel e nativa em Apple silicon, com a versão ${version} do seu software.`,
      tr: `Steinberg, ${model} modelini yazılımının ${version} sürümüyle macOS 26 Tahoe'da Intel Mac'lerde uyumlu, Apple silicon'da yerel (native) olarak değerlendiriyor.`,
    },
    source: STEINBERG_TAHOE,
    reported: '2026-07',
  };
}

// UR242 / UR44: Steinberg's notes 1 and 2 (USB driver on top of TOOLS, Basic FX Suite for plug-ins).
function steinbergTahoeTools(model: string, version: string): Report {
  return {
    ...steinbergTahoe(model, version),
    steps: {
      en: [
        `Install TOOLS for ${model} (V${version} or the latest) from Steinberg's site.`,
        'Then install Yamaha Steinberg USB Driver V3.1.7 or later on top of it, as Steinberg\'s table requires.',
        'Install Basic FX Suite V3.0.0 if you want the bundled plug-ins to work on macOS 26.',
      ],
      de: [
        `Installiere TOOLS for ${model} (V${version} oder die neueste) von Steinbergs Website.`,
        'Installiere danach den Yamaha Steinberg USB Driver V3.1.7 oder neuer darüber, wie Steinbergs Tabelle es verlangt.',
        'Installiere Basic FX Suite V3.0.0, wenn die mitgelieferten Plug-ins unter macOS 26 funktionieren sollen.',
      ],
      fr: [
        `Installez TOOLS for ${model} (V${version} ou la plus récente) depuis le site de Steinberg.`,
        'Installez ensuite par-dessus le Yamaha Steinberg USB Driver V3.1.7 ou plus récent, comme l\'exige le tableau de Steinberg.',
        'Installez Basic FX Suite V3.0.0 pour que les plug-ins fournis fonctionnent sous macOS 26.',
      ],
      es: [
        `Instala TOOLS for ${model} (V${version} o la más reciente) desde la web de Steinberg.`,
        'Después instala encima el Yamaha Steinberg USB Driver V3.1.7 o posterior, como exige la tabla de Steinberg.',
        'Instala Basic FX Suite V3.0.0 si quieres que los plug-ins incluidos funcionen en macOS 26.',
      ],
      it: [
        `Installa TOOLS for ${model} (V${version} o la più recente) dal sito di Steinberg.`,
        'Poi installa sopra lo Yamaha Steinberg USB Driver V3.1.7 o successivo, come richiesto dalla tabella di Steinberg.',
        'Installa Basic FX Suite V3.0.0 se vuoi che i plug-in inclusi funzionino su macOS 26.',
      ],
      ja: [
        `Steinberg のサイトから TOOLS for ${model}（V${version} または最新版）をインストールします。`,
        'Steinberg の対応表の指示どおり、その上から Yamaha Steinberg USB Driver V3.1.7 以降をインストールします。',
        '付属プラグインを macOS 26 で使う場合は Basic FX Suite V3.0.0 をインストールします。',
      ],
      nl: [
        `Installeer TOOLS for ${model} (V${version} of de nieuwste) via de site van Steinberg.`,
        'Installeer daarna de Yamaha Steinberg USB Driver V3.1.7 of nieuwer eroverheen, zoals Steinbergs tabel vereist.',
        'Installeer Basic FX Suite V3.0.0 als je de meegeleverde plug-ins op macOS 26 wilt gebruiken.',
      ],
      pt: [
        `Instale o TOOLS for ${model} (V${version} ou o mais recente) a partir do site da Steinberg.`,
        'Depois instale por cima o Yamaha Steinberg USB Driver V3.1.7 ou posterior, como a tabela da Steinberg exige.',
        'Instale o Basic FX Suite V3.0.0 se quiser que os plug-ins incluídos funcionem no macOS 26.',
      ],
      tr: [
        `Steinberg'in sitesinden TOOLS for ${model} (V${version} veya en yenisi) kur.`,
        'Steinberg tablosunun istediği gibi, ardından üzerine Yamaha Steinberg USB Driver V3.1.7 veya daha yenisini kur.',
        'Paketle gelen eklentilerin macOS 26\'da çalışması için Basic FX Suite V3.0.0\'ı kur.',
      ],
    },
  };
}

// ---------------------------------------------------------------- HP LaserJet Pro P1106 (HP Community)

const p1106Tahoe: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'On macOS Tahoe 26.2 the Mac detects the P1106/P1108 but it does not print properly; HP\'s suggested fixes (HP app, Universal Print Driver, AirPrint) did not help, and HP\'s agent said 26.2 is not listed as supported for this series.',
    de: 'Unter macOS Tahoe 26.2 erkennt der Mac den P1106/P1108, druckt aber nicht richtig; HPs Lösungsvorschläge (HP-App, Universal-Druckertreiber, AirPrint) halfen nicht, und laut HP-Mitarbeiter ist 26.2 für diese Serie nicht als unterstützt gelistet.',
    fr: 'Sous macOS Tahoe 26.2, le Mac détecte la P1106/P1108 mais elle n\'imprime pas correctement ; les solutions proposées par HP (app HP, pilote universel, AirPrint) n\'ont pas aidé, et l\'agent HP a indiqué que 26.2 n\'est pas listé comme pris en charge pour cette série.',
    es: 'En macOS Tahoe 26.2 el Mac detecta la P1106/P1108 pero no imprime bien; las soluciones que propuso HP (app de HP, controlador universal, AirPrint) no funcionaron, y el agente de HP dijo que 26.2 no figura como compatible para esta serie.',
    it: 'Su macOS Tahoe 26.2 il Mac rileva la P1106/P1108 ma non stampa correttamente; le soluzioni suggerite da HP (app HP, driver universale, AirPrint) non sono servite e l\'operatore HP ha detto che 26.2 non è elencato come supportato per questa serie.',
    ja: 'macOS Tahoe 26.2 では Mac が P1106/P1108 を認識するものの正しく印刷できません。HP が提案した方法（HP アプリ、ユニバーサルプリントドライバー、AirPrint）では解決せず、HP の担当者はこのシリーズで 26.2 は対応 OS に含まれていないと回答しています。',
    nl: 'Op macOS Tahoe 26.2 herkent de Mac de P1106/P1108, maar hij drukt niet goed af; HP\'s voorgestelde oplossingen (HP-app, universele printdriver, AirPrint) hielpen niet, en de HP-medewerker zei dat 26.2 niet als ondersteund vermeld staat voor deze serie.',
    pt: 'No macOS Tahoe 26.2 o Mac detecta a P1106/P1108, mas ela não imprime corretamente; as soluções sugeridas pela HP (app HP, driver universal, AirPrint) não ajudaram, e o agente da HP disse que o 26.2 não consta como suportado para esta série.',
    tr: 'macOS Tahoe 26.2\'de Mac, P1106/P1108\'i algılıyor ama düzgün yazdırmıyor; HP\'nin önerdiği çözümler (HP uygulaması, Universal Print Driver, AirPrint) işe yaramadı ve HP temsilcisi 26.2\'nin bu seri için desteklenenler arasında olmadığını söyledi.',
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/HP-LaserJet-P1106-P1108-Driver-Compatibility-Issue-on-macOS/m-p/9583224' },
  reported: '2026-01',
};

export const run20261214a: Device[] = [
  canonPixma('canon-pixma-g2000', 'PIXMA G2000', canonMacCups('PIXMA G2000')),
  canonPixma('canon-pixma-g3000', 'PIXMA G3000', canonMacCups('PIXMA G3000')),
  canonPixma('canon-pixma-mg3670', 'PIXMA MG3670', canonMacCups('PIXMA MG3670')),
  { slug: 'canon-pixma-g1010', type: 'printers', brand: 'Canon', model: 'PIXMA G1010', kind: INKJET_PRINTER, reports: [canonMacUnsupported('PIXMA G1010')] },
  epsonInkTank('epson-l365', 'L365'),
  epsonInkTank('epson-l565', 'L565'),
  epsonInkTank('epson-l4160', 'L4160'),
  epsonInkTank('epson-l6170', 'L6170'),
  { slug: 'hp-laserjet-pro-p1106', type: 'printers', brand: 'HP', model: 'LaserJet Pro P1106', kind: LASER_PRINTER, reports: [p1106Tahoe] },
  { slug: 'steinberg-ur12', type: 'audio', brand: 'Steinberg', model: 'UR12', kind: AUDIO_KIND, reports: [steinbergW11('UR12', '2.0.4'), steinbergTahoe('UR12', '3.1.7')] },
  { slug: 'steinberg-ur22c', type: 'audio', brand: 'Steinberg', model: 'UR22C', kind: AUDIO_KIND, reports: [steinbergW11('UR22C', '1.5.0'), steinbergTahoe('UR22C', '4.1.0')] },
  { slug: 'steinberg-ur242', type: 'audio', brand: 'Steinberg', model: 'UR242', kind: AUDIO_KIND, reports: [steinbergW11('UR242', '1.1.2'), steinbergTahoeTools('UR242', '1.2.0')] },
  { slug: 'steinberg-ur44', type: 'audio', brand: 'Steinberg', model: 'UR44', kind: AUDIO_KIND, reports: [steinbergW11('UR44', '2.2.2'), steinbergTahoeTools('UR44', '2.3.0')] },
];

export const run20261214aExtra: Record<string, Report[]> = {};
