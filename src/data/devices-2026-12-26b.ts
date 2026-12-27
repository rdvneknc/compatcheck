// Run 2026-12-26b: Epson L850 / Expression Home XP-2100 / WorkForce WF-2850 / WorkForce WF-7710 / LQ-310
// (Epson Windows 11 support list); macOS reports for existing Canon CanoScan LiDE 210 / LiDE 500F / LiDE 60 /
// 4400F / 5600F / 8800F / 9000F (Canon Japan per-model OS lists: the newest Mac version Canon supports);
// Focusrite Scarlett Solo (1st Gen) / Scarlett 18i6 (1st Gen) (Focusrite Windows and macOS compatibility pages,
// updated 2026-12-24); BOSS GT-100 / ME-25 (BOSS Windows and macOS compatibility pages, updated 2026-10-30).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, epsonInkTank } from './devices-2026-12-13b';
import { epsonPrinterW11 } from './devices-2026-12-13a';
import { DOT_MATRIX } from './devices-2026-12-15a';
import { INKJET_AIO, USB_PEDAL } from './devices-2026-12-16b';
import { scarlettRangeMac } from './devices-2026-12-19a';
import { scarlett1W11 } from './devices-2026-12-26a';

// ---------------------------------------------------------------- Epson, Windows 11

const EPSON_W11_SRC = { label: 'Epson (official Windows 11 support list)', url: 'https://download.epson.com.sg/generic_brochures/Windows_11.pdf' };

const lq310W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "Epson's Windows 11 support list includes the LQ-310 (in its \"LQ-310/350\" dot-matrix entry), so take the driver from the LQ-310 page on Epson's support site.",
    de: 'Epsons Windows-11-Supportliste enthält den LQ-310 (im Nadeldrucker-Eintrag „LQ-310/350“); nimm den Treiber von der LQ-310-Seite auf Epsons Support-Website.',
    fr: "La liste de prise en charge Windows 11 d'Epson inclut la LQ-310 (dans l'entrée matricielle « LQ-310/350 ») : prenez le pilote sur la page LQ-310 du site d'assistance Epson.",
    es: 'La lista de compatibilidad con Windows 11 de Epson incluye la LQ-310 (en la entrada de matriciales «LQ-310/350»), así que descarga el controlador de la página de la LQ-310 en el sitio de soporte de Epson.',
    it: "L'elenco di supporto Windows 11 di Epson include la LQ-310 (nella voce per stampanti ad aghi «LQ-310/350»): scarica il driver dalla pagina LQ-310 sul sito di supporto Epson.",
    ja: 'Epson の Windows 11 対応リストには、ドットインパクトプリンターの「LQ-310/350」として LQ-310 が掲載されています。ドライバーは Epson サポートサイトの LQ-310 のページから入手してください。',
    nl: 'Epsons Windows 11-ondersteuningslijst noemt de LQ-310 (in de matrixprinter-regel "LQ-310/350"); haal de driver van de LQ-310-pagina op Epsons supportsite.',
    pt: 'A lista de suporte ao Windows 11 da Epson inclui a LQ-310 (na entrada de matriciais "LQ-310/350"), então baixe o driver da página da LQ-310 no site de suporte da Epson.',
    tr: "Epson'un Windows 11 destek listesi LQ-310'u nokta vuruşlu yazıcılar bölümündeki \"LQ-310/350\" satırında gösteriyor; sürücüyü Epson destek sitesindeki LQ-310 sayfasından al.",
  },
  source: EPSON_W11_SRC,
};

// ---------------------------------------------------------------- Canon CanoScan, macOS (Canon Japan OS lists)

/** Canon Japan per-model OS list: newest Mac version listed is old; Canon states unlisted systems get no drivers. */
export function canonJpMacEnded(model: string, newest: string, url: string): Report {
  return {
    system: 'macos', status: 'broken',
    summary: {
      en: `Canon Japan's software list for the ${model} ends at ${newest} on the Mac side, and Canon says it offers no drivers for systems that are not listed, so there is no Canon driver for current macOS versions such as macOS 26 Tahoe.`,
      de: `Canon Japans Softwareliste für den ${model} endet auf Mac-Seite bei ${newest}, und Canon bietet nach eigener Aussage keine Treiber für nicht aufgeführte Systeme an; für aktuelle macOS-Versionen wie macOS 26 Tahoe gibt es also keinen Canon-Treiber.`,
      fr: `La liste logicielle de Canon Japon pour le ${model} s'arrête à ${newest} côté Mac, et Canon indique ne fournir aucun pilote pour les systèmes non listés : il n'existe donc pas de pilote Canon pour les macOS actuels comme macOS 26 Tahoe.`,
      es: `La lista de software de Canon Japón para el ${model} termina en ${newest} en Mac, y Canon indica que no ofrece controladores para sistemas no incluidos, así que no hay controlador de Canon para versiones actuales de macOS como macOS 26 Tahoe.`,
      it: `L'elenco software di Canon Giappone per lo ${model} si ferma a ${newest} per Mac, e Canon dichiara di non fornire driver per i sistemi non elencati: non esiste quindi un driver Canon per le versioni attuali di macOS come macOS 26 Tahoe.`,
      ja: `キヤノン（日本）の ${model} ソフトウエア一覧では、Mac は ${newest} までしか掲載されておらず、掲載外の OS にはドライバーを提供しないとされています。そのため macOS 26 Tahoe など現行の macOS 用のキヤノン製ドライバーはありません。`,
      nl: `De softwarelijst van Canon Japan voor de ${model} stopt voor Mac bij ${newest}, en Canon levert naar eigen zeggen geen drivers voor systemen die niet vermeld staan; voor actuele macOS-versies zoals macOS 26 Tahoe is er dus geen Canon-driver.`,
      pt: `A lista de software da Canon Japão para o ${model} termina no ${newest} no Mac, e a Canon diz que não oferece drivers para sistemas não listados, então não há driver da Canon para versões atuais do macOS como o macOS 26 Tahoe.`,
      tr: `Canon Japonya'nın ${model} yazılım listesi Mac tarafında ${newest} sürümünde bitiyor ve Canon listede olmayan sistemler için sürücü sunmadığını belirtiyor; yani macOS 26 Tahoe gibi güncel macOS sürümleri için Canon sürücüsü yok.`,
    },
    source: { label: `Canon Japan: ${model} software by OS`, url },
  };
}

// ---------------------------------------------------------------- Focusrite Scarlett 1st Gen

const FOCUSRITE_WIN = { label: 'Focusrite: Windows compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/14369604878738-Focusrite-compatibility-on-Windows' };
const FOCUSRITE_MAC = { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754-Focusrite-compatibility-on-macOS' };

const solo1W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "Focusrite's Windows compatibility table lists the Scarlett Solo (1st Gen) as compatible with Windows 11 on both Intel/AMD and ARM64 PCs, with no caveats; the driver is on Focusrite's downloads page.",
    de: 'Focusrites Windows-Kompatibilitätstabelle führt das Scarlett Solo (1st Gen) ohne Einschränkungen als kompatibel mit Windows 11 auf Intel/AMD- und ARM64-PCs; der Treiber steht auf Focusrites Download-Seite.',
    fr: "Le tableau de compatibilité Windows de Focusrite indique la Scarlett Solo (1st Gen) comme compatible avec Windows 11 sur PC Intel/AMD et ARM64, sans réserve ; le pilote se trouve sur la page de téléchargements de Focusrite.",
    es: 'La tabla de compatibilidad con Windows de Focusrite muestra la Scarlett Solo (1st Gen) como compatible con Windows 11 en PC Intel/AMD y ARM64, sin salvedades; el controlador está en la página de descargas de Focusrite.',
    it: 'La tabella di compatibilità Windows di Focusrite indica la Scarlett Solo (1st Gen) come compatibile con Windows 11 su PC Intel/AMD e ARM64, senza riserve; il driver è nella pagina download di Focusrite.',
    ja: 'Focusrite の Windows 対応表では、Scarlett Solo（1st Gen）は Intel/AMD と ARM64 の Windows 11 で注意事項なしの「対応」とされています。ドライバーは Focusrite のダウンロードページにあります。',
    nl: 'Focusrites Windows-compatibiliteitstabel noemt de Scarlett Solo (1st Gen) zonder voorbehoud compatibel met Windows 11 op Intel/AMD- en ARM64-pc\'s; de driver staat op Focusrites downloadpagina.',
    pt: 'A tabela de compatibilidade com Windows da Focusrite indica a Scarlett Solo (1st Gen) como compatível com o Windows 11 em PCs Intel/AMD e ARM64, sem ressalvas; o driver está na página de downloads da Focusrite.',
    tr: "Focusrite'ın Windows uyumluluk tablosu Scarlett Solo (1st Gen) modelini Intel/AMD ve ARM64 bilgisayarlarda Windows 11 ile herhangi bir not düşmeden uyumlu gösteriyor; sürücü Focusrite'ın indirme sayfasında.",
  },
  source: FOCUSRITE_WIN,
  reported: '2026-12',
};

const scarlett18i6Mac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: 'Focusrite marks the Scarlett 18i6 (1st Gen) as working with caveats on macOS 15 Sequoia and 26 Tahoe (choosing an invalid clock source can cause odd behaviour), and Scarlett MixControl does not run on Tahoe or later.',
    de: 'Focusrite führt das Scarlett 18i6 (1st Gen) unter macOS 15 Sequoia und 26 Tahoe nur mit Einschränkungen als nutzbar (eine ungültige Clock-Quelle kann seltsames Verhalten auslösen), und Scarlett MixControl läuft ab Tahoe nicht mehr.',
    fr: 'Focusrite indique que la Scarlett 18i6 (1st Gen) fonctionne avec réserves sous macOS 15 Sequoia et 26 Tahoe (une source d\'horloge invalide peut provoquer un comportement étrange), et Scarlett MixControl ne tourne plus à partir de Tahoe.',
    es: 'Focusrite indica que la Scarlett 18i6 (1st Gen) funciona con salvedades en macOS 15 Sequoia y 26 Tahoe (elegir una fuente de reloj no válida puede causar un comportamiento extraño), y Scarlett MixControl no funciona desde Tahoe.',
    it: 'Focusrite indica che la Scarlett 18i6 (1st Gen) funziona con riserva su macOS 15 Sequoia e 26 Tahoe (scegliere una sorgente di clock non valida può causare comportamenti anomali), e Scarlett MixControl non funziona da Tahoe in poi.',
    ja: 'Focusrite は Scarlett 18i6（1st Gen）を macOS 15 Sequoia と 26 Tahoe で「注意付きで対応」としています（無効なクロックソースを選ぶと予期しない動作になることがあります）。また Scarlett MixControl は Tahoe 以降で動作しません。',
    nl: 'Focusrite noemt de Scarlett 18i6 (1st Gen) bruikbaar met voorbehoud op macOS 15 Sequoia en 26 Tahoe (een ongeldige klokbron kan vreemd gedrag geven), en Scarlett MixControl draait niet meer vanaf Tahoe.',
    pt: 'A Focusrite indica que a Scarlett 18i6 (1st Gen) funciona com ressalvas no macOS 15 Sequoia e 26 Tahoe (escolher uma fonte de clock inválida pode causar comportamento estranho), e o Scarlett MixControl não roda a partir do Tahoe.',
    tr: 'Focusrite, Scarlett 18i6 (1st Gen) modelini macOS 15 Sequoia ve 26 Tahoe\'da çekinceli olarak çalışır gösteriyor (geçersiz bir saat kaynağı seçmek tuhaf davranışlara yol açabiliyor); Scarlett MixControl ise Tahoe ve sonrasında çalışmıyor.',
  },
  source: FOCUSRITE_MAC,
  reported: '2026-12',
};

// ---------------------------------------------------------------- BOSS GT-100 / ME-25

const BOSS_WIN = { label: 'BOSS: compatibility with Windows', url: 'https://www.boss.info/global/support/support_news/25090811win1/' };
const BOSS_MAC = { label: 'BOSS: compatibility with macOS', url: 'https://www.boss.info/us/support/support_news/25090811m1/' };

const gt100W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'BOSS lists the GT-100 (as "GT-100 Ver.2") with both its USB driver and its editor software compatible with Windows 11 as downloads; ARM-based PCs and virtual Windows installations are not supported.',
    de: 'BOSS führt das GT-100 (als „GT-100 Ver.2“) mit USB-Treiber und Editor-Software als Windows-11-kompatibel, beides als Download; PCs mit ARM-Prozessor und virtuelle Windows-Installationen werden nicht unterstützt.',
    fr: 'BOSS indique que le GT-100 (sous le nom « GT-100 Ver.2 ») est compatible avec Windows 11, pilote USB et logiciel d\'édition à télécharger ; les PC ARM et les Windows virtualisés ne sont pas pris en charge.',
    es: 'BOSS indica que la GT-100 (como «GT-100 Ver.2») es compatible con Windows 11, tanto su controlador USB como su editor, que se descargan; los PC con ARM y los Windows virtualizados no son compatibles.',
    it: 'BOSS indica la GT-100 (come «GT-100 Ver.2») compatibile con Windows 11, sia il driver USB sia l\'editor, da scaricare; i PC ARM e le installazioni virtuali di Windows non sono supportati.',
    ja: 'BOSS は GT-100（「GT-100 Ver.2」として掲載）の USB ドライバーと専用エディターを Windows 11 対応（ダウンロード提供）としています。ARM 搭載 PC と仮想環境の Windows には対応していません。',
    nl: 'BOSS noemt de GT-100 (als "GT-100 Ver.2") met USB-driver en editorsoftware compatibel met Windows 11, beide als download; pc\'s met ARM-processor en virtuele Windows-installaties worden niet ondersteund.',
    pt: 'A BOSS indica a GT-100 (como "GT-100 Ver.2") compatível com o Windows 11, tanto o driver USB quanto o editor, para baixar; PCs com ARM e Windows virtualizado não são compatíveis.',
    tr: 'BOSS, GT-100\'ü ("GT-100 Ver.2" olarak) USB sürücüsü ve düzenleme yazılımıyla birlikte Windows 11 uyumlu gösteriyor, ikisi de indirilerek kuruluyor; ARM işlemcili bilgisayarlar ve sanal Windows kurulumları desteklenmiyor.',
  },
  source: BOSS_WIN,
  reported: '2026-10',
};

const gt100Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'BOSS\'s macOS table marks the GT-100 (listed as "GT-100 Ver.2") as supported on macOS 26 Tahoe, with both the driver and the editor available as downloads from BOSS.',
    de: 'BOSS\' macOS-Tabelle führt das GT-100 (als „GT-100 Ver.2“) unter macOS 26 Tahoe als unterstützt; Treiber und Editor gibt es als Download bei BOSS.',
    fr: 'Le tableau macOS de BOSS indique le GT-100 (sous le nom « GT-100 Ver.2 ») comme pris en charge sous macOS 26 Tahoe, pilote et éditeur étant à télécharger chez BOSS.',
    es: 'La tabla de macOS de BOSS marca la GT-100 (como «GT-100 Ver.2») como compatible con macOS 26 Tahoe; el controlador y el editor se descargan de BOSS.',
    it: 'La tabella macOS di BOSS indica la GT-100 (come «GT-100 Ver.2») supportata su macOS 26 Tahoe, con driver ed editor scaricabili da BOSS.',
    ja: 'BOSS の macOS 対応表では、GT-100（「GT-100 Ver.2」として掲載）は macOS 26 Tahoe に対応しており、ドライバーとエディターは BOSS のサイトからダウンロードできます。',
    nl: 'De macOS-tabel van BOSS noemt de GT-100 (als "GT-100 Ver.2") ondersteund op macOS 26 Tahoe; driver en editor zijn bij BOSS te downloaden.',
    pt: 'A tabela de macOS da BOSS marca a GT-100 (como "GT-100 Ver.2") como suportada no macOS 26 Tahoe, com driver e editor para baixar no site da BOSS.',
    tr: 'BOSS\'un macOS tablosu GT-100\'ü ("GT-100 Ver.2" olarak) macOS 26 Tahoe\'da destekleniyor gösteriyor; sürücü ve düzenleyici BOSS\'tan indirilebiliyor.',
  },
  source: BOSS_MAC,
  reported: '2026-10',
};

const me25W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: 'BOSS puts the ME-25 on the list of products that are not supported in its Windows compatibility notice, so there is no Windows 11 driver or editor for it.',
    de: 'BOSS führt das ME-25 in seinem Windows-Kompatibilitätshinweis unter den nicht unterstützten Produkten; für Windows 11 gibt es also weder Treiber noch Editor.',
    fr: 'BOSS place le ME-25 dans la liste des produits non pris en charge de sa note de compatibilité Windows : il n\'existe donc ni pilote ni éditeur pour Windows 11.',
    es: 'BOSS incluye la ME-25 en la lista de productos no compatibles de su aviso de compatibilidad con Windows, así que no hay controlador ni editor para Windows 11.',
    it: 'BOSS inserisce la ME-25 nell\'elenco dei prodotti non supportati del suo avviso di compatibilità Windows: non esistono quindi driver né editor per Windows 11.',
    ja: 'BOSS の Windows 対応状況ページでは、ME-25 は「非対応製品」の一覧に入っており、Windows 11 用のドライバーやエディターはありません。',
    nl: 'BOSS zet de ME-25 in zijn Windows-compatibiliteitsbericht bij de niet-ondersteunde producten; voor Windows 11 is er dus geen driver of editor.',
    pt: 'A BOSS coloca a ME-25 na lista de produtos não suportados do seu aviso de compatibilidade com Windows, então não há driver nem editor para o Windows 11.',
    tr: 'BOSS, Windows uyumluluk duyurusunda ME-25\'i desteklenmeyen ürünler listesine koyuyor; yani Windows 11 için sürücü veya düzenleyici yok.',
  },
  source: BOSS_WIN,
  reported: '2026-10',
};

const me25Mac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'BOSS\'s macOS table marks the ME-25 with "No" for both the driver and the editor on macOS 26 Tahoe.',
    de: 'BOSS\' macOS-Tabelle markiert das ME-25 unter macOS 26 Tahoe sowohl beim Treiber als auch beim Editor mit „Nein“.',
    fr: 'Le tableau macOS de BOSS indique « Non » pour le ME-25 sous macOS 26 Tahoe, aussi bien pour le pilote que pour l\'éditeur.',
    es: 'La tabla de macOS de BOSS marca la ME-25 con «No» tanto para el controlador como para el editor en macOS 26 Tahoe.',
    it: 'La tabella macOS di BOSS indica «No» per la ME-25 su macOS 26 Tahoe, sia per il driver sia per l\'editor.',
    ja: 'BOSS の macOS 対応表では、ME-25 は macOS 26 Tahoe でドライバー・エディターとも「No（非対応）」とされています。',
    nl: 'De macOS-tabel van BOSS geeft de ME-25 op macOS 26 Tahoe een "No" voor zowel de driver als de editor.',
    pt: 'A tabela de macOS da BOSS marca a ME-25 com "No" tanto para o driver quanto para o editor no macOS 26 Tahoe.',
    tr: 'BOSS\'un macOS tablosu, ME-25 için macOS 26 Tahoe\'da hem sürücüde hem düzenleyicide "No" (hayır) gösteriyor.',
  },
  source: BOSS_MAC,
  reported: '2026-10',
};

// ---------------------------------------------------------------- Run

export const run20261226b: Device[] = [
  epsonInkTank('epson-l850', 'L850'),
  { slug: 'epson-expression-home-xp-2100', type: 'printers', brand: 'Epson', model: 'Expression Home XP-2100', kind: INKJET_AIO, reports: [epsonPrinterW11('Expression Home XP-2100')] },
  { slug: 'epson-workforce-wf-2850', type: 'printers', brand: 'Epson', model: 'WorkForce WF-2850', kind: INKJET_AIO, reports: [epsonPrinterW11('WorkForce WF-2850')] },
  { slug: 'epson-workforce-wf-7710', type: 'printers', brand: 'Epson', model: 'WorkForce WF-7710', kind: INKJET_AIO, reports: [epsonPrinterW11('WorkForce WF-7710')] },
  { slug: 'epson-lq-310', type: 'printers', brand: 'Epson', model: 'LQ-310', kind: DOT_MATRIX, reports: [lq310W11] },
  { slug: 'focusrite-scarlett-solo-1st-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett Solo (1st Gen)', kind: AUDIO_KIND, reports: [solo1W11, { ...scarlettRangeMac('Scarlett Solo', 'Scarlett 1st Gen'), reported: '2026-12' }] },
  { slug: 'focusrite-scarlett-18i6-1st-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i6 (1st Gen)', kind: AUDIO_KIND, reports: [scarlett1W11('Scarlett 18i6 (1st Gen)'), scarlett18i6Mac] },
  { slug: 'boss-gt-100', type: 'audio', brand: 'BOSS', model: 'GT-100', kind: USB_PEDAL, reports: [gt100W11, gt100Mac] },
  { slug: 'boss-me-25', type: 'audio', brand: 'BOSS', model: 'ME-25', kind: USB_PEDAL, reports: [me25W11, me25Mac] },
];

export const run20261226bExtra: Record<string, Report[]> = {
  'canon-canoscan-lide-210': [canonJpMacEnded('CanoScan LiDE 210', 'macOS 10.15', 'https://canon.jp/support/software/os?pr=3041')],
  'canon-canoscan-lide-500f': [canonJpMacEnded('CanoScan LiDE 500F', 'Mac OS X 10.6', 'https://canon.jp/support/software/os?pr=330')],
  'canon-canoscan-lide-60': [canonJpMacEnded('CanoScan LiDE 60', 'Mac OS X 10.6', 'https://canon.jp/support/software/os?pr=331')],
  'canon-canoscan-4400f': [canonJpMacEnded('CanoScan 4400F', 'OS X 10.9', 'https://canon.jp/support/software/os?pr=306')],
  'canon-canoscan-5600f': [canonJpMacEnded('CanoScan 5600F', 'macOS 10.14', 'https://canon.jp/support/software/os?pr=2700')],
  'canon-canoscan-8800f': [canonJpMacEnded('CanoScan 8800F', 'OS X 10.10', 'https://canon.jp/support/software/os?pr=2538')],
  'canon-canoscan-9000f': [canonJpMacEnded('CanoScan 9000F', 'macOS 10.13', 'https://canon.jp/support/software/os?pr=3009')],
};
