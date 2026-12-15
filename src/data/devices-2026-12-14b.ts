// Run 2026-12-14b: five more Canon PIXMA models on macOS (Canon Asia's macOS list),
// HP LaserJet Professional P1102 on Windows 11 (HP Community),
// Focusrite Scarlett 6i6 (1st Gen) and Forte (Focusrite's Windows / macOS compatibility pages),
// PreSonus AudioBox 22VSL (PreSonus' Windows 11 and macOS Tahoe notices),
// and Logitech BRIO / C615 webcams (Logitech's own spec and compatibility pages).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { hpNoWin11 } from './templates';
import { AUDIO_KIND, WEBCAM_KIND, canonMacCups, canonMacUnsupported, canonPixma } from './devices-2026-12-13b';
import { scarlett3Mac } from './devices-2026-12-13a';

const INKJET_PRINTER: Localized<string> = { en: 'Inkjet printer', de: 'Tintenstrahldrucker', fr: 'Imprimante jet d\'encre', es: 'Impresora de inyección de tinta', it: 'Stampante a getto d\'inchiostro', ja: 'インクジェットプリンター', nl: 'Inkjetprinter', pt: 'Impressora jato de tinta', tr: 'Mürekkep püskürtmeli yazıcı' };

// ---------------------------------------------------------------- Focusrite

const FOCUSRITE_WIN = { label: 'Focusrite: Windows compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/14369604878738' };
const FOCUSRITE_MAC = { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754' };

export function focusriteW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Focusrite's Windows compatibility page rates the ${model} as compatible with Windows 11 24H2 on Intel/AMD PCs and on ARM64; get the driver from the ${model} downloads on Focusrite's site.`,
      de: `Focusrites Windows-Kompatibilitätsseite stuft das ${model} unter Windows 11 24H2 auf Intel/AMD-PCs und auf ARM64 als kompatibel ein; den Treiber gibt es bei den ${model}-Downloads auf Focusrites Website.`,
      fr: `La page de compatibilité Windows de Focusrite classe la ${model} comme compatible avec Windows 11 24H2 sur PC Intel/AMD et sur ARM64 ; le pilote se trouve dans les téléchargements ${model} du site de Focusrite.`,
      es: `La página de compatibilidad con Windows de Focusrite considera la ${model} compatible con Windows 11 24H2 en PC Intel/AMD y en ARM64; el controlador está en las descargas de la ${model} en la web de Focusrite.`,
      it: `La pagina di compatibilità Windows di Focusrite indica la ${model} come compatibile con Windows 11 24H2 su PC Intel/AMD e su ARM64; il driver si trova tra i download della ${model} sul sito di Focusrite.`,
      ja: `Focusrite の Windows 対応ページでは、${model} は Intel/AMD PC と ARM64 の Windows 11 24H2 で「対応」とされています。ドライバーは Focusrite のサイトの ${model} ダウンロードから入手してください。`,
      nl: `Focusrites Windows-compatibiliteitspagina noemt de ${model} compatibel met Windows 11 24H2 op Intel/AMD-pc's en op ARM64; de driver staat bij de ${model}-downloads op de site van Focusrite.`,
      pt: `A página de compatibilidade com Windows da Focusrite classifica a ${model} como compatível com o Windows 11 24H2 em PCs Intel/AMD e em ARM64; o driver está nos downloads da ${model} no site da Focusrite.`,
      tr: `Focusrite'ın Windows uyumluluk sayfası ${model} modelini Intel/AMD bilgisayarlarda ve ARM64'te Windows 11 24H2 ile uyumlu gösteriyor; sürücüyü Focusrite'ın sitesindeki ${model} indirmelerinden al.`,
    },
    source: FOCUSRITE_WIN,
    reported: '2026-12',
  };
}

const forteW11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: 'Focusrite marks the Forte as unsupported on Windows 11 24H2 and has ended development support for it, so no fixed driver is coming.',
    de: 'Focusrite führt das Forte unter Windows 11 24H2 als nicht unterstützt und hat die Weiterentwicklung dafür eingestellt; ein korrigierter Treiber ist also nicht zu erwarten.',
    fr: 'Focusrite indique que la Forte n\'est pas prise en charge sous Windows 11 24H2 et a arrêté son développement : aucun pilote corrigé n\'est prévu.',
    es: 'Focusrite marca la Forte como no compatible con Windows 11 24H2 y ha dejado de desarrollarla, así que no llegará un controlador corregido.',
    it: 'Focusrite indica la Forte come non supportata su Windows 11 24H2 e ne ha terminato lo sviluppo, quindi non arriverà un driver corretto.',
    ja: 'Focusrite は Forte を Windows 11 24H2 で非対応としており、開発サポートも終了しているため、修正ドライバーは提供されない見込みです。',
    nl: 'Focusrite noemt de Forte niet ondersteund op Windows 11 24H2 en heeft de ontwikkeling ervan beëindigd, dus er komt geen gerepareerde driver.',
    pt: 'A Focusrite marca a Forte como não suportada no Windows 11 24H2 e encerrou o desenvolvimento para ela, então não virá um driver corrigido.',
    tr: 'Focusrite, Forte\'yi Windows 11 24H2\'de desteklenmiyor olarak gösteriyor ve geliştirme desteğini bitirdi; yani düzeltilmiş bir sürücü gelmeyecek.',
  },
  source: FOCUSRITE_WIN,
  reported: '2026-12',
};

const forteMac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'Focusrite lists the Forte as not compatible with macOS 26 Tahoe or 15 Sequoia on Intel or Apple silicon, noting that the Forte Control installer fails on recent macOS.',
    de: 'Focusrite führt das Forte als nicht kompatibel mit macOS 26 Tahoe und 15 Sequoia, auf Intel wie auf Apple Silicon, und weist darauf hin, dass das Installationsprogramm von Forte Control auf aktuellen macOS-Versionen scheitert.',
    fr: 'Focusrite indique que la Forte n\'est pas compatible avec macOS 26 Tahoe ni 15 Sequoia, sur Intel comme sur Apple silicon, et précise que l\'installation de Forte Control échoue sur les macOS récents.',
    es: 'Focusrite indica que la Forte no es compatible con macOS 26 Tahoe ni 15 Sequoia, ni en Intel ni en Apple silicon, y señala que el instalador de Forte Control falla en los macOS recientes.',
    it: 'Focusrite indica la Forte come non compatibile con macOS 26 Tahoe e 15 Sequoia, né su Intel né su Apple silicon, e segnala che il programma di installazione di Forte Control non riesce sui macOS recenti.',
    ja: 'Focusrite は Forte を Intel・Apple シリコンともに macOS 26 Tahoe と 15 Sequoia で非対応としており、最近の macOS では Forte Control のインストーラーが失敗すると記しています。',
    nl: 'Focusrite noemt de Forte niet compatibel met macOS 26 Tahoe en 15 Sequoia, op Intel noch Apple silicon, en meldt dat het installatieprogramma van Forte Control op recente macOS-versies mislukt.',
    pt: 'A Focusrite indica a Forte como não compatível com o macOS 26 Tahoe nem com o 15 Sequoia, em Intel ou Apple silicon, e observa que o instalador do Forte Control falha nos macOS recentes.',
    tr: 'Focusrite, Forte\'yi Intel ve Apple silicon\'da macOS 26 Tahoe ve 15 Sequoia ile uyumsuz gösteriyor ve Forte Control kurulumunun yeni macOS sürümlerinde başarısız olduğunu belirtiyor.',
  },
  source: FOCUSRITE_MAC,
  reported: '2026-11',
};

// ---------------------------------------------------------------- PreSonus AudioBox 22VSL

const PRESONUS_W11 = { label: 'PreSonus: Windows 11 compatibility with PreSonus products', url: 'https://support.presonus.com/hc/en-us/articles/4404160624653-Windows-11-Compatibility-with-PreSonus-Products' };
const PRESONUS_TAHOE = { label: 'PreSonus: macOS 26 Tahoe compatibility with PreSonus products', url: 'https://support.presonus.com/hc/en-us/articles/39570418779277-macOS-26-Tahoe-iOS-26-iPadOS-26-Compatibility-with-PreSonus-products' };

const vsl22W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'PreSonus lists the AudioBox 22VSL as supported on Windows 11 with Universal Control 3.6 or newer, but notes that its VSL mixer software is discontinued.',
    de: 'PreSonus führt das AudioBox 22VSL unter Windows 11 mit Universal Control ab 3.6 als unterstützt, weist aber darauf hin, dass die zugehörige VSL-Mixersoftware eingestellt ist.',
    fr: 'PreSonus indique l\'AudioBox 22VSL comme prise en charge sous Windows 11 avec Universal Control 3.6 ou plus récent, mais précise que son logiciel de mixage VSL est abandonné.',
    es: 'PreSonus indica la AudioBox 22VSL como compatible con Windows 11 con Universal Control 3.6 o posterior, pero señala que su software de mezcla VSL está descontinuado.',
    it: 'PreSonus indica l\'AudioBox 22VSL come supportata su Windows 11 con Universal Control 3.6 o successivo, ma segnala che il software di mixaggio VSL è stato dismesso.',
    ja: 'PreSonus は AudioBox 22VSL を Universal Control 3.6 以降で Windows 11 対応としていますが、ミキサーソフト VSL は提供終了と記しています。',
    nl: 'PreSonus noemt de AudioBox 22VSL ondersteund op Windows 11 met Universal Control 3.6 of nieuwer, maar meldt dat de VSL-mixersoftware is stopgezet.',
    pt: 'A PreSonus indica a AudioBox 22VSL como suportada no Windows 11 com o Universal Control 3.6 ou mais recente, mas observa que o software de mixagem VSL foi descontinuado.',
    tr: 'PreSonus, AudioBox 22VSL\'i Universal Control 3.6 veya üstüyle Windows 11\'de destekleniyor olarak gösteriyor, ancak VSL mikser yazılımının artık geliştirilmediğini belirtiyor.',
  },
  source: PRESONUS_W11,
  reported: '2021-10',
};

const vsl22Mac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: 'PreSonus lists the AudioBox 22VSL as supported on macOS 26 Tahoe via Universal Control, but its discontinued VSL software does not run on Tahoe, so only the basic interface functions are available.',
    de: 'PreSonus führt das AudioBox 22VSL unter macOS 26 Tahoe über Universal Control als unterstützt, die eingestellte VSL-Software läuft unter Tahoe aber nicht; nutzbar sind also nur die Grundfunktionen des Interfaces.',
    fr: 'PreSonus indique l\'AudioBox 22VSL comme prise en charge sous macOS 26 Tahoe via Universal Control, mais son logiciel VSL abandonné ne fonctionne pas sous Tahoe : seules les fonctions de base de l\'interface sont disponibles.',
    es: 'PreSonus indica la AudioBox 22VSL como compatible con macOS 26 Tahoe mediante Universal Control, pero su software VSL descontinuado no funciona en Tahoe, así que solo están disponibles las funciones básicas de la interfaz.',
    it: 'PreSonus indica l\'AudioBox 22VSL come supportata su macOS 26 Tahoe tramite Universal Control, ma il software VSL dismesso non funziona su Tahoe, quindi restano disponibili solo le funzioni di base dell\'interfaccia.',
    ja: 'PreSonus は AudioBox 22VSL を Universal Control 経由で macOS 26 Tahoe 対応としていますが、提供終了した VSL ソフトは Tahoe で動作しないため、使えるのはインターフェースの基本機能のみです。',
    nl: 'PreSonus noemt de AudioBox 22VSL ondersteund op macOS 26 Tahoe via Universal Control, maar de stopgezette VSL-software werkt niet op Tahoe, dus alleen de basisfuncties van de interface zijn beschikbaar.',
    pt: 'A PreSonus indica a AudioBox 22VSL como suportada no macOS 26 Tahoe via Universal Control, mas o software VSL descontinuado não funciona no Tahoe, então só as funções básicas da interface ficam disponíveis.',
    tr: 'PreSonus, AudioBox 22VSL\'i Universal Control üzerinden macOS 26 Tahoe\'da destekleniyor olarak gösteriyor, ancak artık geliştirilmeyen VSL yazılımı Tahoe\'da çalışmıyor; yalnızca ses kartının temel işlevleri kullanılabiliyor.',
  },
  source: PRESONUS_TAHOE,
  reported: '2025-09',
};

// ---------------------------------------------------------------- Logitech webcams

const LOGI_W11_LIST = { label: 'Logitech: business personal workspace devices compatible with Windows 11', url: 'https://hub.sync.logitech.com/zonewireless/post/logitech-business-personal-workspace-devices-compatible-with-windows-11-CT3WWkmyjw3ChCM' };
const BRIO_REQ = { label: 'Logitech: BRIO system requirements and software compatibility', url: 'https://hub.sync.logitech.com/brio/post/system-requirements-and-video-collaboration-software-compatibility-RrNjN1qP8oD9fU4' };
const C615_SPECS = { label: 'Logitech: HD Webcam C615 technical specifications', url: 'https://support.logi.com/hc/en-us/articles/360023305914-Logitech-HD-Webcam-C615-Technical-Specifications' };

const brioW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Logitech includes the BRIO (Brio 4K) in its list of webcams compatible with Windows 11.',
    de: 'Logitech führt die BRIO (Brio 4K) in seiner Liste der mit Windows 11 kompatiblen Webcams.',
    fr: 'Logitech inclut la BRIO (Brio 4K) dans sa liste de webcams compatibles avec Windows 11.',
    es: 'Logitech incluye la BRIO (Brio 4K) en su lista de webcams compatibles con Windows 11.',
    it: 'Logitech include la BRIO (Brio 4K) nel suo elenco di webcam compatibili con Windows 11.',
    ja: 'Logitech は BRIO（Brio 4K）を Windows 11 対応ウェブカメラの一覧に含めています。',
    nl: 'Logitech zet de BRIO (Brio 4K) in zijn lijst met webcams die compatibel zijn met Windows 11.',
    pt: 'A Logitech inclui a BRIO (Brio 4K) na sua lista de webcams compatíveis com o Windows 11.',
    tr: 'Logitech, BRIO\'yu (Brio 4K) Windows 11 ile uyumlu web kameraları listesine dahil ediyor.',
  },
  source: LOGI_W11_LIST,
  reported: '2024-06',
};

const brioMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Logitech\'s BRIO requirements list macOS 10.10 or later, and the included USB 3.0 cable also works in USB 2.0 ports.',
    de: 'Logitechs Systemanforderungen für die BRIO nennen macOS 10.10 oder neuer; das mitgelieferte USB-3.0-Kabel funktioniert auch an USB-2.0-Anschlüssen.',
    fr: 'La configuration requise de la BRIO selon Logitech indique macOS 10.10 ou ultérieur, et le câble USB 3.0 fourni fonctionne aussi sur les ports USB 2.0.',
    es: 'Los requisitos de Logitech para la BRIO indican macOS 10.10 o posterior, y el cable USB 3.0 incluido también funciona en puertos USB 2.0.',
    it: 'I requisiti di Logitech per la BRIO indicano macOS 10.10 o successivo, e il cavo USB 3.0 incluso funziona anche con le porte USB 2.0.',
    ja: 'Logitech の BRIO 動作環境は macOS 10.10 以降で、付属の USB 3.0 ケーブルは USB 2.0 ポートでも使えます。',
    nl: 'Logitechs systeemeisen voor de BRIO noemen macOS 10.10 of nieuwer, en de meegeleverde USB 3.0-kabel werkt ook op USB 2.0-poorten.',
    pt: 'Os requisitos da Logitech para a BRIO indicam macOS 10.10 ou posterior, e o cabo USB 3.0 incluído também funciona em portas USB 2.0.',
    tr: 'Logitech\'in BRIO sistem gereksinimleri macOS 10.10 veya sonrasını belirtiyor; kutudan çıkan USB 3.0 kablosu USB 2.0 bağlantı noktalarında da çalışıyor.',
  },
  source: BRIO_REQ,
  reported: '2024-10',
};

const c615W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Logitech\'s technical specifications for the C615 list Windows 11 (and Windows 10) as supported.',
    de: 'Logitechs technische Daten zur C615 nennen Windows 11 (und Windows 10) als unterstützt.',
    fr: 'Les caractéristiques techniques de la C615 publiées par Logitech indiquent Windows 11 (et Windows 10) comme pris en charge.',
    es: 'Las especificaciones técnicas de Logitech para la C615 indican Windows 11 (y Windows 10) como compatibles.',
    it: 'Le specifiche tecniche di Logitech per la C615 indicano Windows 11 (e Windows 10) come supportati.',
    ja: 'Logitech の C615 技術仕様では、Windows 11（および Windows 10）が対応 OS として記載されています。',
    nl: 'Logitechs technische specificaties voor de C615 noemen Windows 11 (en Windows 10) als ondersteund.',
    pt: 'As especificações técnicas da Logitech para a C615 indicam o Windows 11 (e o Windows 10) como suportados.',
    tr: 'Logitech\'in C615 teknik özellikleri Windows 11\'i (ve Windows 10\'u) desteklenen sistemler arasında gösteriyor.',
  },
  source: C615_SPECS,
};

const c615Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Logitech\'s C615 specifications list macOS 11 Big Sur and macOS 12 Monterey; newer macOS versions are not named on the page.',
    de: 'Logitechs Spezifikationen zur C615 nennen macOS 11 Big Sur und macOS 12 Monterey; neuere macOS-Versionen werden auf der Seite nicht aufgeführt.',
    fr: 'Les caractéristiques de la C615 chez Logitech citent macOS 11 Big Sur et macOS 12 Monterey ; les versions plus récentes de macOS ne sont pas mentionnées sur la page.',
    es: 'Las especificaciones de Logitech para la C615 indican macOS 11 Big Sur y macOS 12 Monterey; las versiones más recientes de macOS no aparecen en la página.',
    it: 'Le specifiche di Logitech per la C615 indicano macOS 11 Big Sur e macOS 12 Monterey; le versioni di macOS più recenti non sono citate nella pagina.',
    ja: 'Logitech の C615 仕様には macOS 11 Big Sur と macOS 12 Monterey が記載されています。それより新しい macOS はページに記載がありません。',
    nl: 'Logitechs specificaties voor de C615 noemen macOS 11 Big Sur en macOS 12 Monterey; nieuwere macOS-versies staan niet op de pagina.',
    pt: 'As especificações da Logitech para a C615 indicam o macOS 11 Big Sur e o macOS 12 Monterey; versões mais recentes do macOS não aparecem na página.',
    tr: 'Logitech\'in C615 özellikleri macOS 11 Big Sur ve macOS 12 Monterey\'yi belirtiyor; daha yeni macOS sürümleri sayfada yer almıyor.',
  },
  source: C615_SPECS,
};

// ---------------------------------------------------------------- Run

export const run20261214b: Device[] = [
  canonPixma('canon-pixma-mg2470', 'PIXMA MG2470', canonMacCups('PIXMA MG2470')),
  canonPixma('canon-pixma-ts5070', 'PIXMA TS5070', canonMacCups('PIXMA TS5070')),
  canonPixma('canon-pixma-mg2970', 'PIXMA MG2970', canonMacUnsupported('PIXMA MG2970')),
  canonPixma('canon-pixma-mg5470', 'PIXMA MG5470', canonMacUnsupported('PIXMA MG5470')),
  { slug: 'canon-pixma-ip7270', type: 'printers', brand: 'Canon', model: 'PIXMA iP7270', kind: INKJET_PRINTER, reports: [canonMacCups('PIXMA iP7270')] },
  { slug: 'focusrite-scarlett-6i6-1st-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 6i6 (1st Gen)', kind: AUDIO_KIND, reports: [focusriteW11('Scarlett 6i6 (1st Gen)'), scarlett3Mac('Scarlett 6i6 (1st Gen)')] },
  { slug: 'focusrite-forte', type: 'audio', brand: 'Focusrite', model: 'Forte', kind: AUDIO_KIND, reports: [forteW11, forteMac] },
  { slug: 'presonus-audiobox-22vsl', type: 'audio', brand: 'PreSonus', model: 'AudioBox 22VSL', kind: AUDIO_KIND, reports: [vsl22W11, vsl22Mac] },
  { slug: 'logitech-brio', type: 'webcams', brand: 'Logitech', model: 'BRIO (Brio 4K)', kind: WEBCAM_KIND, reports: [brioW11, brioMac] },
  { slug: 'logitech-c615', type: 'webcams', brand: 'Logitech', model: 'C615 HD Webcam', kind: WEBCAM_KIND, reports: [c615W11, c615Mac] },
];

export const run20261214bExtra: Record<string, Report[]> = {
  'hp-laserjet-professional-p1102': [
    hpNoWin11('https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Driver-windows-11-to-P1102/m-p/8232668', '2021-12'),
  ],
};
