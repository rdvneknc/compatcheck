// Run 2026-12-27a: BOSS ME-80 / GT-1000 / KATANA-100 MkII / GT-10 (BOSS Windows and macOS compatibility
// pages, updated 2026-10-30); Focusrite Scarlett 2i4 (2nd Gen) and Saffire Pro 14 / Pro 24 / Pro 26
// (Focusrite Windows and macOS compatibility pages, updated 2026-12-24); Windows 11 and macOS reports for the
// existing Canon CanoScan LiDE 20 / LiDE 30 (Canon Japan per-model OS lists).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { FIREWIRE_AUDIO } from './devices-2026-12-13a';
import { focusriteW11 } from './devices-2026-12-14b';
import { USB_PEDAL } from './devices-2026-12-16b';
import { GUITAR_AMP } from './devices-2026-12-17a';
import { scarlettRangeMac } from './devices-2026-12-19a';
import { canonJpMacEnded } from './devices-2026-12-26b';

// ---------------------------------------------------------------- BOSS

const BOSS_WIN = { label: 'BOSS: compatibility with Windows', url: 'https://www.boss.info/au/support/support_news/25090811win1' };
const BOSS_MAC = { label: 'BOSS: compatibility with macOS', url: 'https://www.boss.info/global/support/support_news/25090811m1/' };

export function bossW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `BOSS marks the ${model} "Yes (Download)" for Windows 11, for both its USB driver and its editor app, so install both from the ${model} page on BOSS's site; ARM-based PCs and virtual Windows are not supported.`,
      de: `BOSS markiert das ${model} für Windows 11 mit „Yes (Download)“, sowohl beim USB-Treiber als auch bei der Editor-App; installiere beides von der ${model}-Seite auf der BOSS-Website. PCs mit ARM-Prozessor und virtuelle Windows-Installationen werden nicht unterstützt.`,
      fr: `BOSS indique « Yes (Download) » pour le ${model} sous Windows 11, pour le pilote USB comme pour l'application d'édition : installez les deux depuis la page ${model} du site BOSS ; les PC ARM et les Windows virtualisés ne sont pas pris en charge.`,
      es: `BOSS marca el ${model} con «Yes (Download)» para Windows 11, tanto el controlador USB como la app de edición, así que instala ambos desde la página del ${model} en la web de BOSS; los PC con ARM y los Windows virtualizados no son compatibles.`,
      it: `BOSS indica «Yes (Download)» per il ${model} su Windows 11, sia per il driver USB sia per l'app di editing: installa entrambi dalla pagina ${model} sul sito BOSS; i PC ARM e le installazioni virtuali di Windows non sono supportati.`,
      ja: `BOSS は ${model} の Windows 11 対応を、USB ドライバー・専用エディターとも「Yes (Download)」としています。BOSS サイトの ${model} のページから両方をインストールしてください。ARM 搭載 PC と仮想環境の Windows には対応していません。`,
      nl: `BOSS geeft de ${model} voor Windows 11 een "Yes (Download)", voor zowel de USB-driver als de editor-app; installeer beide vanaf de ${model}-pagina op de BOSS-site. Pc's met ARM-processor en virtuele Windows-installaties worden niet ondersteund.`,
      pt: `A BOSS marca o ${model} com "Yes (Download)" para o Windows 11, tanto o driver USB quanto o app editor, então instale os dois pela página do ${model} no site da BOSS; PCs com ARM e Windows virtualizado não são compatíveis.`,
      tr: `BOSS, ${model} için Windows 11'de hem USB sürücüsünü hem de düzenleyici uygulamayı "Yes (Download)" olarak işaretliyor; ikisini de BOSS sitesindeki ${model} sayfasından kur. ARM işlemcili bilgisayarlar ve sanal Windows kurulumları desteklenmiyor.`,
    },
    source: BOSS_WIN,
    reported: '2026-10',
  };
}

export function bossTahoe(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `BOSS's macOS table marks the ${model} "Yes (Download)" on macOS 26 Tahoe for both the driver and the editor app, with no extra remarks; both are downloads from BOSS's site.`,
      de: `BOSS' macOS-Tabelle markiert das ${model} unter macOS 26 Tahoe für Treiber und Editor-App mit „Yes (Download)“, ohne weitere Hinweise; beides gibt es als Download auf der BOSS-Website.`,
      fr: `Le tableau macOS de BOSS indique « Yes (Download) » pour le ${model} sous macOS 26 Tahoe, pilote et application d'édition, sans autre remarque ; les deux se téléchargent sur le site BOSS.`,
      es: `La tabla de macOS de BOSS marca el ${model} con «Yes (Download)» en macOS 26 Tahoe para el controlador y la app de edición, sin más observaciones; ambos se descargan de la web de BOSS.`,
      it: `La tabella macOS di BOSS indica «Yes (Download)» per il ${model} su macOS 26 Tahoe, sia per il driver sia per l'app di editing, senza altre note; entrambi si scaricano dal sito BOSS.`,
      ja: `BOSS の macOS 対応表では、${model} は macOS 26 Tahoe でドライバー・専用エディターとも「Yes (Download)」で、特記事項はありません。どちらも BOSS のサイトからダウンロードします。`,
      nl: `De macOS-tabel van BOSS geeft de ${model} op macOS 26 Tahoe een "Yes (Download)" voor driver en editor-app, zonder verdere opmerkingen; beide zijn te downloaden op de BOSS-site.`,
      pt: `A tabela de macOS da BOSS marca o ${model} com "Yes (Download)" no macOS 26 Tahoe para o driver e o app editor, sem outras observações; os dois são baixados do site da BOSS.`,
      tr: `BOSS'un macOS tablosu ${model} için macOS 26 Tahoe'da hem sürücüyü hem düzenleyici uygulamayı ek not olmadan "Yes (Download)" olarak gösteriyor; ikisi de BOSS sitesinden indiriliyor.`,
    },
    source: BOSS_MAC,
    reported: '2026-10',
  };
}

const gt10W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: 'BOSS marks the GT-10 "No" for Windows 11 for both its USB driver and its editor (Windows 10 was still "Yes"), so there is no BOSS software for it on Windows 11.',
    de: 'BOSS markiert das GT-10 für Windows 11 sowohl beim USB-Treiber als auch beim Editor mit „No“ (Windows 10 war noch „Yes“); für Windows 11 gibt es also keine BOSS-Software dafür.',
    fr: 'BOSS indique « No » pour le GT-10 sous Windows 11, pour le pilote USB comme pour l\'éditeur (Windows 10 était encore « Yes ») : il n\'existe donc aucun logiciel BOSS pour lui sous Windows 11.',
    es: 'BOSS marca la GT-10 con «No» para Windows 11, tanto el controlador USB como el editor (Windows 10 aún era «Yes»), así que no hay software de BOSS para ella en Windows 11.',
    it: 'BOSS indica «No» per la GT-10 su Windows 11, sia per il driver USB sia per l\'editor (Windows 10 era ancora «Yes»): non esiste quindi software BOSS per Windows 11.',
    ja: 'BOSS は GT-10 の Windows 11 対応を、USB ドライバー・エディターとも「No」としています（Windows 10 は「Yes」でした）。Windows 11 用の BOSS 製ソフトウェアはありません。',
    nl: 'BOSS geeft de GT-10 voor Windows 11 een "No" voor zowel de USB-driver als de editor (Windows 10 was nog "Yes"); voor Windows 11 is er dus geen BOSS-software.',
    pt: 'A BOSS marca a GT-10 com "No" para o Windows 11, tanto o driver USB quanto o editor (o Windows 10 ainda era "Yes"), então não há software da BOSS para ela no Windows 11.',
    tr: 'BOSS, GT-10 için Windows 11\'de hem USB sürücüsünü hem düzenleyiciyi "No" olarak işaretliyor (Windows 10 hâlâ "Yes"); yani Windows 11 için BOSS yazılımı yok.',
  },
  source: BOSS_WIN,
  reported: '2026-10',
};

// ---------------------------------------------------------------- Focusrite Saffire FireWire

const FOCUSRITE_WIN = { label: 'Focusrite: Windows compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/14369604878738' };
const FOCUSRITE_MAC = { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754' };

function saffireFwW11(model: string): Report {
  return {
    system: 'windows-11', status: 'broken',
    summary: {
      en: `Focusrite's Windows table marks the ${model}, together with the rest of its Saffire FireWire line, as not compatible with Windows 11 on Intel/AMD or ARM64, because development support for these units has ended.`,
      de: `Focusrites Windows-Tabelle führt das ${model} zusammen mit der übrigen Saffire-FireWire-Reihe als nicht kompatibel mit Windows 11 auf Intel/AMD und ARM64, da die Entwicklung für diese Geräte eingestellt ist.`,
      fr: `Le tableau Windows de Focusrite indique la ${model}, comme le reste de sa gamme Saffire FireWire, comme incompatible avec Windows 11 sur Intel/AMD et ARM64, le développement de ces appareils étant terminé.`,
      es: `La tabla de Windows de Focusrite marca la ${model}, junto con el resto de su línea Saffire FireWire, como incompatible con Windows 11 en Intel/AMD y ARM64, porque terminó el desarrollo de estos equipos.`,
      it: `La tabella Windows di Focusrite indica la ${model}, insieme al resto della linea Saffire FireWire, come non compatibile con Windows 11 su Intel/AMD e ARM64, perché lo sviluppo per questi dispositivi è terminato.`,
      ja: `Focusrite の Windows 対応表では、${model} は他の Saffire FireWire 製品と同じく、開発サポート終了のため Intel/AMD・ARM64 の Windows 11 で「非対応」とされています。`,
      nl: `Focusrites Windows-tabel noemt de ${model}, samen met de rest van de Saffire FireWire-reeks, niet compatibel met Windows 11 op Intel/AMD en ARM64, omdat de ontwikkeling voor deze apparaten is beëindigd.`,
      pt: `A tabela de Windows da Focusrite marca a ${model}, junto com o resto da linha Saffire FireWire, como incompatível com o Windows 11 em Intel/AMD e ARM64, porque o desenvolvimento desses aparelhos terminou.`,
      tr: `Focusrite'ın Windows tablosu ${model} modelini diğer Saffire FireWire ürünleriyle birlikte, geliştirme desteği sona erdiği için Intel/AMD ve ARM64'te Windows 11 ile uyumsuz gösteriyor.`,
    },
    source: FOCUSRITE_WIN,
    reported: '2026-12',
  };
}

function saffireFwMac(model: string): Report {
  return {
    system: 'macos', status: 'broken',
    summary: {
      en: `Focusrite rates the Saffire FireWire range, including the ${model}, as not compatible with macOS 26 Tahoe on Intel or Apple silicon Macs, and does not support it on Sequoia either, since development support has ended.`,
      de: `Focusrite stuft die Saffire-FireWire-Reihe einschließlich des ${model} als nicht kompatibel mit macOS 26 Tahoe auf Intel- und Apple-Silicon-Macs ein und unterstützt sie auch unter Sequoia nicht, da die Entwicklung eingestellt ist.`,
      fr: `Focusrite considère la gamme Saffire FireWire, ${model} comprise, comme incompatible avec macOS 26 Tahoe sur Mac Intel et Apple silicon, et ne la prend pas non plus en charge sous Sequoia, le développement étant terminé.`,
      es: `Focusrite considera la gama Saffire FireWire, incluida la ${model}, incompatible con macOS 26 Tahoe en Mac con Intel y Apple silicon, y tampoco la admite en Sequoia, porque terminó su desarrollo.`,
      it: `Focusrite considera la gamma Saffire FireWire, ${model} compresa, non compatibile con macOS 26 Tahoe su Mac Intel e Apple silicon, e non la supporta neppure su Sequoia, perché lo sviluppo è terminato.`,
      ja: `Focusrite は ${model} を含む Saffire FireWire シリーズを、開発サポート終了のため Intel Mac・Apple シリコン Mac の macOS 26 Tahoe で「非対応」とし、Sequoia でもサポートしていません。`,
      nl: `Focusrite noemt de Saffire FireWire-reeks, inclusief de ${model}, niet compatibel met macOS 26 Tahoe op Intel- en Apple silicon-Macs, en ondersteunt hem ook niet op Sequoia, omdat de ontwikkeling is beëindigd.`,
      pt: `A Focusrite considera a linha Saffire FireWire, incluindo a ${model}, incompatível com o macOS 26 Tahoe em Macs Intel e Apple silicon, e também não a suporta no Sequoia, porque o desenvolvimento terminou.`,
      tr: `Focusrite, ${model} dahil Saffire FireWire serisini geliştirme desteği sona erdiği için Intel ve Apple silicon Mac'lerde macOS 26 Tahoe ile uyumsuz sayıyor ve Sequoia'da da desteklemiyor.`,
    },
    source: FOCUSRITE_MAC,
    reported: '2026-12',
  };
}

// ---------------------------------------------------------------- Canon CanoScan LiDE 20 / 30, Windows 11

/** Canon Japan per-model OS list ends at a 32-bit-only Windows version; Windows 11 exists only as 64-bit. */
export function canonJpW11None(model: string, newest: string, url: string): Report {
  return {
    system: 'windows-11', status: 'broken',
    summary: {
      en: `Canon Japan's software list for the ${model} stops at ${newest} (32-bit only), and Canon says it provides no drivers for unlisted systems; Windows 11 is 64-bit only, so there is no Canon driver for it.`,
      de: `Canon Japans Softwareliste für den ${model} endet bei ${newest} (nur 32 Bit), und Canon bietet nach eigener Aussage keine Treiber für nicht aufgeführte Systeme; Windows 11 gibt es nur als 64-Bit-System, also existiert dafür kein Canon-Treiber.`,
      fr: `La liste logicielle de Canon Japon pour le ${model} s'arrête à ${newest} (32 bits uniquement), et Canon indique ne fournir aucun pilote pour les systèmes non listés ; Windows 11 n'existant qu'en 64 bits, il n'y a pas de pilote Canon pour lui.`,
      es: `La lista de software de Canon Japón para el ${model} termina en ${newest} (solo 32 bits), y Canon indica que no ofrece controladores para sistemas no incluidos; Windows 11 solo existe en 64 bits, así que no hay controlador de Canon para él.`,
      it: `L'elenco software di Canon Giappone per lo ${model} si ferma a ${newest} (solo 32 bit), e Canon dichiara di non fornire driver per i sistemi non elencati; Windows 11 esiste solo a 64 bit, quindi non c'è un driver Canon.`,
      ja: `キヤノン（日本）の ${model} ソフトウエア一覧は ${newest}（32ビット版のみ）までで、掲載外の OS にはドライバーを提供しないとされています。Windows 11 は 64ビット版しかないため、キヤノン製ドライバーはありません。`,
      nl: `De softwarelijst van Canon Japan voor de ${model} stopt bij ${newest} (alleen 32-bit), en Canon levert naar eigen zeggen geen drivers voor niet-vermelde systemen; Windows 11 bestaat alleen als 64-bit, dus er is geen Canon-driver voor.`,
      pt: `A lista de software da Canon Japão para o ${model} termina no ${newest} (apenas 32 bits), e a Canon diz que não oferece drivers para sistemas não listados; o Windows 11 só existe em 64 bits, então não há driver da Canon para ele.`,
      tr: `Canon Japonya'nın ${model} yazılım listesi ${newest} (yalnızca 32 bit) sürümünde bitiyor ve Canon listede olmayan sistemler için sürücü sunmadığını belirtiyor; Windows 11 yalnızca 64 bit olduğundan onun için Canon sürücüsü yok.`,
    },
    source: { label: `Canon Japan: ${model} software by OS`, url },
  };
}

const LIDE20_URL = 'https://canon.jp/support/software/os?pr=341';
const LIDE30_URL = 'https://canon.jp/support/software/os?pr=340';

// ---------------------------------------------------------------- Run

export const run20261227a: Device[] = [
  { slug: 'boss-me-80', type: 'audio', brand: 'BOSS', model: 'ME-80', kind: USB_PEDAL, reports: [bossW11('ME-80'), bossTahoe('ME-80')] },
  { slug: 'boss-gt-1000', type: 'audio', brand: 'BOSS', model: 'GT-1000', kind: USB_PEDAL, reports: [bossW11('GT-1000'), bossTahoe('GT-1000')] },
  { slug: 'boss-katana-100-mkii', type: 'audio', brand: 'BOSS', model: 'KATANA-100 MkII', kind: GUITAR_AMP, reports: [bossW11('KATANA-100 MkII'), bossTahoe('KATANA-100 MkII')] },
  { slug: 'boss-gt-10', type: 'audio', brand: 'BOSS', model: 'GT-10', kind: USB_PEDAL, reports: [gt10W11] },
  { slug: 'focusrite-scarlett-2i4-2nd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 2i4 (2nd Gen)', kind: AUDIO_KIND, reports: [focusriteW11('Scarlett 2i4 (2nd Gen)'), { ...scarlettRangeMac('Scarlett 2i4 (2nd Gen)', 'Scarlett 2nd Gen'), reported: '2026-12' }] },
  { slug: 'focusrite-saffire-pro-14', type: 'audio', brand: 'Focusrite', model: 'Saffire Pro 14', kind: FIREWIRE_AUDIO, reports: [saffireFwW11('Saffire Pro 14'), saffireFwMac('Saffire Pro 14')] },
  { slug: 'focusrite-saffire-pro-24', type: 'audio', brand: 'Focusrite', model: 'Saffire Pro 24', kind: FIREWIRE_AUDIO, reports: [saffireFwW11('Saffire Pro 24'), saffireFwMac('Saffire Pro 24')] },
  { slug: 'focusrite-saffire-pro-26', type: 'audio', brand: 'Focusrite', model: 'Saffire Pro 26', kind: FIREWIRE_AUDIO, reports: [saffireFwW11('Saffire Pro 26'), saffireFwMac('Saffire Pro 26')] },
];

export const run20261227aExtra: Record<string, Report[]> = {
  'canon-canoscan-lide-20': [canonJpW11None('CanoScan LiDE 20', 'Windows 7', LIDE20_URL), canonJpMacEnded('CanoScan LiDE 20', 'Mac OS X 10.5', LIDE20_URL)],
  'canon-canoscan-lide-30': [canonJpW11None('CanoScan LiDE 30', 'Windows Vista', LIDE30_URL), canonJpMacEnded('CanoScan LiDE 30', 'Mac OS X 10.5', LIDE30_URL)],
};
