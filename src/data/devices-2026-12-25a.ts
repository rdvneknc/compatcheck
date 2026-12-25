// Run 2026-12-25a: Canon imageCLASS MF241d / MF244dw / MF249dw / MF232w / MF237w / MF212w (Canon Asia Windows 64-bit
// MFDrivers pages list Windows 11); Steinberg CI1 and CI2 / CI2+ (Steinberg Windows 11 and macOS Tahoe tables);
// M-Audio M-Track Duo / M-Track Duo HD / M-Track 2x2M / AIR 192|8 (M-Audio Windows 11 and macOS 26 Tahoe pages).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND, mAudioTahoe, mAudioW11 } from './devices-2026-12-13b';
import { LASER_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { steinbergW11v } from './devices-2026-12-24b';

// ---------------------------------------------------------------- Canon imageCLASS, Windows 11 (Canon Asia driver pages)

const MF240_URL = 'https://asia.canon/en/support/0100772901';
const mf241dW11 = canonAsiaW11('imageCLASS MF241d', 'MF241d MFDrivers V5.20 with UFR II V21.75 and ScanGear V11.3', 'https://asia.canon/en/support/0100772902', '2026-12');
const mf244dwW11 = canonAsiaW11('imageCLASS MF244dw', 'MF249dw/MF246dn/MF244dw MFDrivers V5.20', MF240_URL, '2026-12');
const mf249dwW11 = canonAsiaW11('imageCLASS MF249dw', 'MF249dw/MF246dn/MF244dw MFDrivers V5.20', MF240_URL, '2026-12');
const MF230_URL = 'https://asia.canon/en/support/0100772501';
const mf232wW11 = canonAsiaW11('imageCLASS MF232w', 'MF237w/MF232w MFDrivers V5.20', MF230_URL, '2026-11');
const mf237wW11 = canonAsiaW11('imageCLASS MF237w', 'MF237w/MF232w MFDrivers V5.20', MF230_URL, '2026-11');
const mf212wW11 = canonAsiaW11('imageCLASS MF212w', 'MF217w/MF216n/MF212w MFDrivers V4.50', 'https://asia.canon/en/support/0100624201', '2026-11');

// ---------------------------------------------------------------- Steinberg CI series, macOS 26 Tahoe

function steinbergTahoeNo(model: string): Report {
  return {
    system: 'macos', status: 'broken',
    summary: {
      en: `Steinberg's macOS 26 Tahoe hardware table marks the ${model} as not compatible on both Intel and Apple silicon Macs, so plan to keep an older macOS or switch interfaces.`,
      de: `Steinbergs Hardwaretabelle zu macOS 26 Tahoe stuft das ${model} auf Intel- und Apple-Silicon-Macs als nicht kompatibel ein; wer es weiter nutzen will, muss bei einem älteren macOS bleiben oder das Interface wechseln.`,
      fr: `Le tableau matériel macOS 26 Tahoe de Steinberg indique le ${model} comme non compatible, sur Mac Intel comme sur Apple silicon : il faut rester sur un macOS plus ancien ou changer d'interface.`,
      es: `La tabla de hardware para macOS 26 Tahoe de Steinberg marca el ${model} como no compatible tanto en Mac con Intel como con Apple silicon, así que toca quedarse en un macOS anterior o cambiar de interfaz.`,
      it: `La tabella hardware per macOS 26 Tahoe di Steinberg indica il ${model} come non compatibile sia su Mac Intel sia su Apple silicon: occorre restare su un macOS precedente o cambiare interfaccia.`,
      ja: `Steinberg の macOS 26 Tahoe ハードウェア対応表では、${model} は Intel Mac・Apple シリコン Mac のどちらでも「非対応」です。使い続けるなら古い macOS のままにするか、別のインターフェースに替える必要があります。`,
      nl: `Steinbergs hardwaretabel voor macOS 26 Tahoe noemt de ${model} niet compatibel op zowel Intel- als Apple silicon-Macs; blijf op een oudere macOS of kies een andere interface.`,
      pt: `A tabela de hardware para o macOS 26 Tahoe da Steinberg marca o ${model} como não compatível em Macs Intel e Apple silicon, então é preciso manter um macOS anterior ou trocar de interface.`,
      tr: `Steinberg'in macOS 26 Tahoe donanım tablosu ${model} modelini hem Intel hem Apple silicon Mac'lerde uyumsuz gösteriyor; kullanmaya devam etmek için eski bir macOS'ta kalmak ya da arayüzü değiştirmek gerekiyor.`,
    },
    source: { label: 'Steinberg: macOS Tahoe product compatibility', url: 'https://www.steinberg.help/r/macos-tahoe-steinberg-product-compatibility' },
    reported: '2026-07',
  };
}

// ---------------------------------------------------------------- M-Audio M-Track Duo, macOS 26 Tahoe

const mTrackDuoTahoe: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'M-Audio\'s macOS 26 Tahoe table lists the M-Track Duo as not supported on Intel or Apple silicon Macs; the newer M-Track Duo HD is the model it marks as supported.',
    de: 'M-Audios Tabelle zu macOS 26 Tahoe führt das M-Track Duo auf Intel- und Apple-Silicon-Macs als nicht unterstützt; als unterstützt markiert ist dort das neuere M-Track Duo HD.',
    fr: 'Le tableau macOS 26 Tahoe de M-Audio indique la M-Track Duo comme non prise en charge sur Mac Intel et Apple silicon ; c\'est la M-Track Duo HD, plus récente, qui y figure comme prise en charge.',
    es: 'La tabla de macOS 26 Tahoe de M-Audio indica la M-Track Duo como no compatible en Mac con Intel ni con Apple silicon; la que aparece como compatible es la más reciente M-Track Duo HD.',
    it: 'La tabella macOS 26 Tahoe di M-Audio indica la M-Track Duo come non supportata su Mac Intel e Apple silicon; quella segnata come supportata è la più recente M-Track Duo HD.',
    ja: 'M-Audio の macOS 26 Tahoe 対応表では、M-Track Duo は Intel Mac・Apple シリコン Mac のどちらでも「非対応」です。対応とされているのは後継の M-Track Duo HD です。',
    nl: 'De macOS 26 Tahoe-tabel van M-Audio noemt de M-Track Duo niet ondersteund op Intel- en Apple silicon-Macs; de nieuwere M-Track Duo HD staat er wel als ondersteund.',
    pt: 'A tabela do macOS 26 Tahoe da M-Audio indica a M-Track Duo como não suportada em Macs Intel e Apple silicon; a que aparece como suportada é a mais recente M-Track Duo HD.',
    tr: 'M-Audio\'nun macOS 26 Tahoe tablosu M-Track Duo\'yu Intel ve Apple silicon Mac\'lerde desteklenmiyor olarak gösteriyor; tabloda desteklenen model daha yeni olan M-Track Duo HD.',
  },
  source: { label: 'M-Audio: macOS 26 Tahoe compatibility', url: 'https://support.m-audio.com/en/support/solutions/articles/69000872803-m-audio-macos-26-tahoe-compatibility' },
};

// ---------------------------------------------------------------- Run

export const run20261225a: Device[] = [
  { slug: 'canon-imageclass-mf241d', type: 'printers', brand: 'Canon', model: 'imageCLASS MF241d', kind: LASER_AIO, reports: [mf241dW11] },
  { slug: 'canon-imageclass-mf244dw', type: 'printers', brand: 'Canon', model: 'imageCLASS MF244dw', kind: LASER_AIO, reports: [mf244dwW11] },
  { slug: 'canon-imageclass-mf249dw', type: 'printers', brand: 'Canon', model: 'imageCLASS MF249dw', kind: LASER_AIO, reports: [mf249dwW11] },
  { slug: 'canon-imageclass-mf232w', type: 'printers', brand: 'Canon', model: 'imageCLASS MF232w', kind: LASER_AIO, reports: [mf232wW11] },
  { slug: 'canon-imageclass-mf237w', type: 'printers', brand: 'Canon', model: 'imageCLASS MF237w', kind: LASER_AIO, reports: [mf237wW11] },
  { slug: 'canon-imageclass-mf212w', type: 'printers', brand: 'Canon', model: 'imageCLASS MF212w', kind: LASER_AIO, reports: [mf212wW11] },
  { slug: 'steinberg-ci1', type: 'audio', brand: 'Steinberg', model: 'CI1', kind: AUDIO_KIND, reports: [steinbergW11v('CI1', '2.0.4'), steinbergTahoeNo('CI1')] },
  { slug: 'steinberg-ci2', type: 'audio', brand: 'Steinberg', model: 'CI2 / CI2+', kind: AUDIO_KIND, reports: [steinbergW11v('CI2 / CI2+', '1.9.9'), steinbergTahoeNo('CI2 / CI2+')] },
  { slug: 'm-audio-m-track-duo', type: 'audio', brand: 'M-Audio', model: 'M-Track Duo', kind: AUDIO_KIND, reports: [mAudioW11('M-Track Duo'), mTrackDuoTahoe] },
  { slug: 'm-audio-m-track-duo-hd', type: 'audio', brand: 'M-Audio', model: 'M-Track Duo HD', kind: AUDIO_KIND, reports: [mAudioW11('M-Track Duo HD'), mAudioTahoe('M-Track Duo HD')] },
  { slug: 'm-audio-m-track-2x2m', type: 'audio', brand: 'M-Audio', model: 'M-Track 2x2M', kind: AUDIO_KIND, reports: [mAudioW11('M-Track 2x2M'), mAudioTahoe('M-Track 2x2M')] },
  { slug: 'm-audio-air-192-8', type: 'audio', brand: 'M-Audio', model: 'AIR 192|8', kind: AUDIO_KIND, reports: [mAudioW11('AIR 192|8'), mAudioTahoe('AIR 192|8')] },
];

export const run20261225aExtra: Record<string, Report[]> = {};
