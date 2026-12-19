// Run 2026-12-19a: Canon PIXMA G1020 / G2020 / G3020 (Windows 11 + macOS AirPrint); Windows 11 reports for
// Canon PIXMA MP237 / MG2470 / G1010 / G2000 / G2010 / G3000 / G3010 / MG3070 / iP2870 (which only had macOS);
// PreSonus Studio 1810c / 1824c; Focusrite Scarlett 2i2 4th Gen / Scarlett 8i6 3rd Gen / Saffire Pro 24 DSP.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { INKJET_PRINTER } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';
import { presonusMac, presonusW11 } from './devices-2026-12-12a';
import { canonAsiaW11 } from './devices-2026-12-18a';

const FIREWIRE_AUDIO: Localized<string> = { en: 'FireWire audio interface', de: 'FireWire-Audiointerface', fr: 'Interface audio FireWire', es: 'Interfaz de audio FireWire', it: 'Interfaccia audio FireWire', ja: 'FireWire オーディオインターフェース', nl: 'FireWire-audio-interface', pt: 'Interface de áudio FireWire', tr: 'FireWire ses kartı' };

// ---------------------------------------------------------------- Canon, Windows 11 (Canon Asia driver pages)

const mp237W11 = canonAsiaW11('PIXMA MP237', 'MP230 series MP Drivers Ver. 1.04', 'https://asia.canon/en/support/0100427001', '2021-10');
const mg2470W11 = canonAsiaW11('PIXMA MG2470', 'MG2470 MP Drivers Ver. 1.04', 'https://asia.canon/en/support/0100533213', '2023-07');
const g1010W11 = canonAsiaW11('PIXMA G1010', 'G1010 Printer Driver Ver.1.03', 'https://asia.canon/en/support/0100911416', '2025-01');
const g2000W11 = canonAsiaW11('PIXMA G2000', 'G2000 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0100698015', '2026-02');
const g2010W11 = canonAsiaW11('PIXMA G2010', 'G2010 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0100911515', '2026-02');
const g3000W11 = canonAsiaW11('PIXMA G3000', 'G3000 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0100698415', '2026-02');
const g3010W11 = canonAsiaW11('PIXMA G3010', 'G3010 MP Drivers Ver.1.04', 'https://asia.canon/en/support/0100911616', '2026-02');
const mg3070W11 = canonAsiaW11('PIXMA MG3070', 'MG3070S MP Drivers Ver.1.05', 'https://asia.canon/en/support/0100761114?model=PIXMA+MG3070__+MG3070S__+MG3077', '2026-02');
const ip2870W11 = canonAsiaW11('PIXMA iP2870', 'iP2800 series Printer Driver Ver. 2.75', 'https://asia.canon/en/support/0100570901', '2021-10');
const g1020W11 = canonAsiaW11('PIXMA G1020', 'G1020 series Printer Driver Ver.1.04', 'https://asia.canon/en/support/0101091203', '2026-08');
const g2020W11 = canonAsiaW11('PIXMA G2020', 'G2020/G2060 series MP Driver Ver.1.04', 'https://asia.canon/en/support/0101091503', '2026-08');
const g3020W11 = canonAsiaW11('PIXMA G3020', 'G3020/G3060 series MP Driver Ver.1.04', 'https://asia.canon/en/support/0101091402?model=4468C', '2026-08');

// ---------------------------------------------------------------- Canon, macOS via AirPrint (Canon Asia macOS list)

const CANON_MAC_SRC = { label: 'Canon Asia: macOS compatibility list for inkjet printers / scanners', url: 'https://asia.canon/en/support/mac-os-compatibility-list-for-inkjet-printer-scanner/notice' };

export function canonMacAirPrint(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Canon's macOS compatibility list gives AirPrint as the way to print with the ${model} on macOS 14 Sonoma, 15 Sequoia and 26 Tahoe, so you add it in System Settings › Printers & Scanners without installing a Canon driver.`,
      de: `Canons macOS-Kompatibilitätsliste nennt AirPrint als Weg, mit dem ${model} unter macOS 14 Sonoma, 15 Sequoia und 26 Tahoe zu drucken; du fügst ihn also unter Systemeinstellungen › Drucker & Scanner hinzu, ohne einen Canon-Treiber zu installieren.`,
      fr: `La liste de compatibilité macOS de Canon indique AirPrint pour imprimer avec la ${model} sous macOS 14 Sonoma, 15 Sequoia et 26 Tahoe : ajoutez-la dans Réglages Système › Imprimantes et scanners, sans installer de pilote Canon.`,
      es: `La lista de compatibilidad con macOS de Canon indica AirPrint para imprimir con la ${model} en macOS 14 Sonoma, 15 Sequoia y 26 Tahoe, así que se añade en Ajustes del Sistema › Impresoras y escáneres sin instalar un controlador de Canon.`,
      it: `L'elenco di compatibilità macOS di Canon indica AirPrint per stampare con la ${model} su macOS 14 Sonoma, 15 Sequoia e 26 Tahoe: aggiungila in Impostazioni di Sistema › Stampanti e scanner senza installare un driver Canon.`,
      ja: `Canon の macOS 対応表では、macOS 14 Sonoma・15 Sequoia・26 Tahoe で ${model} を使う方法は AirPrint とされています。Canon のドライバーを入れずに、システム設定 › プリンタとスキャナで追加できます。`,
      nl: `Canons macOS-compatibiliteitslijst noemt AirPrint als manier om met de ${model} te printen op macOS 14 Sonoma, 15 Sequoia en 26 Tahoe; je voegt hem toe via Systeeminstellingen › Printers en scanners zonder Canon-driver.`,
      pt: `A lista de compatibilidade com macOS da Canon indica o AirPrint para imprimir com a ${model} no macOS 14 Sonoma, 15 Sequoia e 26 Tahoe, então basta adicioná-la em Ajustes do Sistema › Impressoras e Scanners, sem instalar driver da Canon.`,
      tr: `Canon'un macOS uyumluluk listesi, ${model} ile macOS 14 Sonoma, 15 Sequoia ve 26 Tahoe'da yazdırma yolu olarak AirPrint'i gösteriyor; yazıcıyı Canon sürücüsü kurmadan Sistem Ayarları › Yazıcılar ve Tarayıcılar'dan ekleyebilirsin.`,
    },
    source: CANON_MAC_SRC,
  };
}

// ---------------------------------------------------------------- Focusrite (range rows on Focusrite's compatibility pages)

const FOCUSRITE_WIN = { label: 'Focusrite: Windows compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/14369604878738' };
const FOCUSRITE_MAC = { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754' };

export function scarlettRangeW11(model: string, range: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Focusrite's Windows compatibility table marks the ${range} range, which includes the ${model}, as compatible with Windows 11 24H2 on both Intel/AMD and ARM64 PCs; install the driver from Focusrite's downloads page.`,
      de: `Focusrites Windows-Kompatibilitätstabelle führt die ${range}-Serie, zu der das ${model} gehört, als kompatibel mit Windows 11 24H2 auf Intel/AMD- und ARM64-PCs; installiere den Treiber von Focusrites Download-Seite.`,
      fr: `Le tableau de compatibilité Windows de Focusrite indique la gamme ${range}, dont fait partie la ${model}, comme compatible avec Windows 11 24H2 sur PC Intel/AMD et ARM64 ; installez le pilote depuis la page de téléchargements de Focusrite.`,
      es: `La tabla de compatibilidad con Windows de Focusrite marca la gama ${range}, que incluye la ${model}, como compatible con Windows 11 24H2 en PC Intel/AMD y ARM64; instala el controlador desde la página de descargas de Focusrite.`,
      it: `La tabella di compatibilità Windows di Focusrite indica la gamma ${range}, che comprende la ${model}, come compatibile con Windows 11 24H2 su PC Intel/AMD e ARM64; installa il driver dalla pagina download di Focusrite.`,
      ja: `Focusrite の Windows 対応表では、${model} を含む ${range} シリーズが Intel/AMD と ARM64 の Windows 11 24H2 で「対応」とされています。ドライバーは Focusrite のダウンロードページからインストールしてください。`,
      nl: `Focusrites Windows-compatibiliteitstabel noemt de ${range}-reeks, waartoe de ${model} behoort, compatibel met Windows 11 24H2 op Intel/AMD- en ARM64-pc's; installeer de driver via Focusrites downloadpagina.`,
      pt: `A tabela de compatibilidade com Windows da Focusrite marca a linha ${range}, que inclui a ${model}, como compatível com o Windows 11 24H2 em PCs Intel/AMD e ARM64; instale o driver pela página de downloads da Focusrite.`,
      tr: `Focusrite'ın Windows uyumluluk tablosu, ${model} modelinin de dahil olduğu ${range} serisini Intel/AMD ve ARM64 bilgisayarlarda Windows 11 24H2 ile uyumlu gösteriyor; sürücüyü Focusrite'ın indirme sayfasından kur.`,
    },
    source: FOCUSRITE_WIN,
    reported: '2026-12',
  };
}

export function scarlettRangeMac(model: string, range: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Focusrite's macOS compatibility table marks the ${range} range, which includes the ${model}, as compatible with macOS 26 Tahoe and 15 Sequoia on Intel and Apple silicon Macs.`,
      de: `Focusrites macOS-Kompatibilitätstabelle führt die ${range}-Serie, zu der das ${model} gehört, als kompatibel mit macOS 26 Tahoe und 15 Sequoia auf Intel- und Apple-Silicon-Macs.`,
      fr: `Le tableau de compatibilité macOS de Focusrite indique la gamme ${range}, dont fait partie la ${model}, comme compatible avec macOS 26 Tahoe et 15 Sequoia sur Mac Intel et Apple silicon.`,
      es: `La tabla de compatibilidad con macOS de Focusrite marca la gama ${range}, que incluye la ${model}, como compatible con macOS 26 Tahoe y 15 Sequoia en Mac con Intel y Apple silicon.`,
      it: `La tabella di compatibilità macOS di Focusrite indica la gamma ${range}, che comprende la ${model}, come compatibile con macOS 26 Tahoe e 15 Sequoia su Mac Intel e Apple silicon.`,
      ja: `Focusrite の macOS 対応表では、${model} を含む ${range} シリーズが Intel Mac・Apple シリコン Mac の macOS 26 Tahoe と 15 Sequoia で「対応」とされています。`,
      nl: `Focusrites macOS-compatibiliteitstabel noemt de ${range}-reeks, waartoe de ${model} behoort, compatibel met macOS 26 Tahoe en 15 Sequoia op Intel- en Apple silicon-Macs.`,
      pt: `A tabela de compatibilidade com macOS da Focusrite marca a linha ${range}, que inclui a ${model}, como compatível com o macOS 26 Tahoe e 15 Sequoia em Macs Intel e Apple silicon.`,
      tr: `Focusrite'ın macOS uyumluluk tablosu, ${model} modelinin de dahil olduğu ${range} serisini Intel ve Apple silicon Mac'lerde macOS 26 Tahoe ve 15 Sequoia ile uyumlu gösteriyor.`,
    },
    source: FOCUSRITE_MAC,
    reported: '2026-11',
  };
}

const pro24W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: 'Focusrite\'s Windows table puts the Saffire Pro 24 DSP, like the rest of its Saffire FireWire line, down as unsupported on Windows 11 24H2 because development support for these units has ended.',
    de: 'Focusrites Windows-Tabelle führt das Saffire Pro 24 DSP wie die übrige Saffire-FireWire-Reihe unter Windows 11 24H2 als nicht unterstützt, da die Entwicklung für diese Geräte beendet ist.',
    fr: 'Le tableau Windows de Focusrite classe la Saffire Pro 24 DSP, comme le reste de sa gamme Saffire FireWire, comme non prise en charge sous Windows 11 24H2, le développement de ces appareils étant terminé.',
    es: 'La tabla de Windows de Focusrite marca la Saffire Pro 24 DSP, como el resto de su línea Saffire FireWire, como no compatible con Windows 11 24H2 porque terminó el desarrollo de estos equipos.',
    it: 'La tabella Windows di Focusrite indica la Saffire Pro 24 DSP, come il resto della linea Saffire FireWire, come non supportata su Windows 11 24H2 perché lo sviluppo per questi dispositivi è terminato.',
    ja: 'Focusrite の Windows 対応表では、Saffire Pro 24 DSP は他の Saffire FireWire 製品と同じく、開発サポート終了のため Windows 11 24H2 で非対応とされています。',
    nl: 'Focusrites Windows-tabel zet de Saffire Pro 24 DSP, net als de rest van de Saffire FireWire-reeks, als niet ondersteund op Windows 11 24H2 omdat de ontwikkeling voor deze apparaten is beëindigd.',
    pt: 'A tabela de Windows da Focusrite marca a Saffire Pro 24 DSP, como o resto da linha Saffire FireWire, como não suportada no Windows 11 24H2 porque o desenvolvimento desses aparelhos terminou.',
    tr: 'Focusrite\'ın Windows tablosu, Saffire Pro 24 DSP\'yi diğer Saffire FireWire ürünleri gibi, bu cihazlar için geliştirme desteği sona erdiğinden Windows 11 24H2\'de desteklenmiyor olarak gösteriyor.',
  },
  source: FOCUSRITE_WIN,
  reported: '2026-12',
};

const pro24Mac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'Focusrite rates the Saffire FireWire range, including the Pro 24 DSP, as not compatible with macOS 26 Tahoe on any Mac or with Apple silicon at all; on Intel Macs with Sequoia it advises against use and calls it untested.',
    de: 'Focusrite stuft die Saffire-FireWire-Reihe einschließlich des Pro 24 DSP als nicht kompatibel mit macOS 26 Tahoe und mit Apple Silicon ein; auf Intel-Macs mit Sequoia rät Focusrite von der Nutzung ab und nennt es ungetestet.',
    fr: 'Focusrite considère la gamme Saffire FireWire, Pro 24 DSP compris, comme incompatible avec macOS 26 Tahoe et avec tout Mac Apple silicon ; sur Mac Intel sous Sequoia, Focusrite la déconseille et la dit non testée.',
    es: 'Focusrite considera la gama Saffire FireWire, incluida la Pro 24 DSP, incompatible con macOS 26 Tahoe y con cualquier Mac con Apple silicon; en Mac Intel con Sequoia desaconseja usarla y la da por no probada.',
    it: 'Focusrite considera la gamma Saffire FireWire, Pro 24 DSP compresa, non compatibile con macOS 26 Tahoe né con i Mac Apple silicon; sui Mac Intel con Sequoia ne sconsiglia l\'uso e la indica come non testata.',
    ja: 'Focusrite は Pro 24 DSP を含む Saffire FireWire シリーズを、macOS 26 Tahoe と Apple シリコン Mac では非対応としています。Sequoia の Intel Mac でも未検証として使用を勧めていません。',
    nl: 'Focusrite noemt de Saffire FireWire-reeks, inclusief de Pro 24 DSP, niet compatibel met macOS 26 Tahoe en met Apple silicon; op Intel-Macs met Sequoia raadt Focusrite gebruik af en noemt het ongetest.',
    pt: 'A Focusrite considera a linha Saffire FireWire, incluindo a Pro 24 DSP, incompatível com o macOS 26 Tahoe e com Macs Apple silicon; em Macs Intel com Sequoia, desaconselha o uso e diz que não foi testada.',
    tr: 'Focusrite, Pro 24 DSP dahil Saffire FireWire serisini macOS 26 Tahoe ve Apple silicon Mac\'lerle uyumsuz sayıyor; Sequoia yüklü Intel Mac\'lerde ise test edilmediğini belirterek kullanılmamasını öneriyor.',
  },
  source: FOCUSRITE_MAC,
  reported: '2026-11',
};

// ---------------------------------------------------------------- Run

export const run20261219a: Device[] = [
  { slug: 'canon-pixma-g1020', type: 'printers', brand: 'Canon', model: 'PIXMA G1020', kind: INKJET_PRINTER, reports: [g1020W11, canonMacAirPrint('PIXMA G1020')] },
  { slug: 'canon-pixma-g2020', type: 'printers', brand: 'Canon', model: 'PIXMA G2020', kind: INKJET_AIO, reports: [g2020W11, canonMacAirPrint('PIXMA G2020')] },
  { slug: 'canon-pixma-g3020', type: 'printers', brand: 'Canon', model: 'PIXMA G3020', kind: INKJET_AIO, reports: [g3020W11, canonMacAirPrint('PIXMA G3020')] },
  { slug: 'presonus-studio-1810c', type: 'audio', brand: 'PreSonus', model: 'Studio 1810c', kind: AUDIO_KIND, reports: [presonusW11('Studio 1810c'), presonusMac('Studio 1810c')] },
  { slug: 'presonus-studio-1824c', type: 'audio', brand: 'PreSonus', model: 'Studio 1824c', kind: AUDIO_KIND, reports: [presonusW11('Studio 1824c'), presonusMac('Studio 1824c')] },
  { slug: 'focusrite-scarlett-2i2-4th-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 2i2 4th Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 2i2', 'Scarlett 4th Gen'), scarlettRangeMac('Scarlett 2i2', 'Scarlett 4th Gen')] },
  { slug: 'focusrite-scarlett-8i6-3rd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 8i6 3rd Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 8i6', 'Scarlett 3rd Gen'), scarlettRangeMac('Scarlett 8i6', 'Scarlett 3rd Gen')] },
  { slug: 'focusrite-saffire-pro-24-dsp', type: 'audio', brand: 'Focusrite', model: 'Saffire Pro 24 DSP', kind: FIREWIRE_AUDIO, reports: [pro24W11, pro24Mac] },
];

export const run20261219aExtra: Record<string, Report[]> = {
  'canon-pixma-mp237': [mp237W11],
  'canon-pixma-mg2470': [mg2470W11],
  'canon-pixma-g1010': [g1010W11],
  'canon-pixma-g2000': [g2000W11],
  'canon-pixma-g2010': [g2010W11],
  'canon-pixma-g3000': [g3000W11],
  'canon-pixma-g3010': [g3010W11],
  'canon-pixma-mg3070': [mg3070W11],
  'canon-pixma-ip2870': [ip2870W11],
};
