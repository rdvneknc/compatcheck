// Run 2026-12-30a (depth run): new Focusrite Scarlett 18i16 4th Gen / Scarlett 18i20 4th Gen (Focusrite Windows and
// macOS compatibility tables, updated 2026-12-24) and Canon i-SENSYS MF832Cdw / imageCLASS MF632Cdw (Canon Japan
// per-model OS lists). Extra reports for existing pages: macOS for Canon imageCLASS MF244dw / MF241d / MF232w /
// MF237w / MF212w (Canon Asia Mac scanner driver V2.15.22 + MF Printer Driver for Mac); Windows 11 for Behringer
// UMC202HD / UMC22 (Behringer product pages) and HP DeskJet 2540 (HP Community accepted solution).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { LASER_AIO } from './devices-2026-12-16b';
import { scarlettRangeW11, scarlettRangeMac } from './devices-2026-12-19a';
import { canonJpTahoeListed } from './devices-2026-12-25b';
import { canonJpW11Listed } from './devices-2026-12-26a';
import { behringerWin } from './devices-2026-12-29a';

// ---------------------------------------------------------------- Canon imageCLASS MF2xx, macOS (Canon Asia)

const CANON_ASIA_MAC_SCAN = { label: 'Canon Asia: Scanner Driver & Utilities for Mac V2.15.22', url: 'https://asia.canon/en/support/0101291303' };

function canonAsiaMacMf(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Canon Asia's Mac scanner driver V2.15.22 (updated November 2026) lists the ${model} for macOS 11 through macOS 27, and Canon's MF Printer Driver & Utilities for Mac also includes the model; install both from Canon's support site.`,
      de: `Canon Asiens Mac-Scannertreiber V2.15.22 (aktualisiert im November 2026) führt den ${model} für macOS 11 bis macOS 27, und Canons MF Printer Driver & Utilities für Mac umfasst das Modell ebenfalls; installiere beides von Canons Support-Website.`,
      fr: `Le pilote de numérisation Mac V2.15.22 de Canon Asie (mis à jour en novembre 2026) liste la ${model} pour macOS 11 à macOS 27, et le MF Printer Driver & Utilities pour Mac de Canon couvre aussi ce modèle : installez les deux depuis le site d'assistance Canon.`,
      es: `El controlador de escáner para Mac V2.15.22 de Canon Asia (actualizado en noviembre de 2026) incluye la ${model} para macOS 11 a macOS 27, y el MF Printer Driver & Utilities para Mac de Canon también cubre el modelo; instala ambos desde el sitio de soporte de Canon.`,
      it: `Il driver scanner per Mac V2.15.22 di Canon Asia (aggiornato a novembre 2026) elenca la ${model} per macOS da 11 a 27, e anche l'MF Printer Driver & Utilities per Mac di Canon include il modello: installali entrambi dal sito di supporto Canon.`,
      ja: `キヤノン アジアの Mac 用スキャナードライバー V2.15.22（2026 年 11 月更新）は ${model} を macOS 11〜macOS 27 対応として掲載しており、Mac 用 MF Printer Driver & Utilities の対応機種にもこの機種が含まれています。どちらもキヤノンのサポートサイトからインストールしてください。`,
      nl: `Canon Azië's Mac-scannerdriver V2.15.22 (bijgewerkt in november 2026) noemt de ${model} voor macOS 11 tot en met macOS 27, en Canons MF Printer Driver & Utilities voor Mac omvat het model ook; installeer beide via Canons supportsite.`,
      pt: `O driver de scanner para Mac V2.15.22 da Canon Ásia (atualizado em novembro de 2026) lista a ${model} para o macOS 11 até o macOS 27, e o MF Printer Driver & Utilities para Mac da Canon também inclui o modelo; instale os dois pelo site de suporte da Canon.`,
      tr: `Canon Asya'nın Mac tarayıcı sürücüsü V2.15.22 (Kasım 2026'da güncellendi) ${model} modelini macOS 11'den macOS 27'ye kadar destekli gösteriyor; Canon'un Mac için MF Printer Driver & Utilities paketi de modeli kapsıyor. İkisini de Canon'un destek sitesinden kur.`,
    },
    source: CANON_ASIA_MAC_SCAN,
    reported: '2026-11',
  };
}

// ---------------------------------------------------------------- Behringer UMC22, Windows

const umc22W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Behringer\'s UMC22 page lists "Windows XP or higher" as supported and says the Windows driver is available from behringer.com; its driver link points to the free ASIO4ALL driver for low-latency recording.',
    de: 'Behringers Seite zum UMC22 nennt „Windows XP oder höher“ als unterstützt und verweist für den Windows-Treiber auf behringer.com; der Treiber-Link führt zum kostenlosen ASIO4ALL für Aufnahmen mit geringer Latenz.',
    fr: 'La page Behringer de l\'UMC22 indique « Windows XP ou supérieur » et précise que le pilote Windows est disponible sur behringer.com ; son lien pilote renvoie vers le pilote gratuit ASIO4ALL pour l\'enregistrement à faible latence.',
    es: 'La página de Behringer de la UMC22 indica «Windows XP o superior» y dice que el controlador de Windows está disponible en behringer.com; su enlace de controlador lleva al controlador gratuito ASIO4ALL para grabar con baja latencia.',
    it: 'La pagina Behringer della UMC22 indica «Windows XP o superiore» e dice che il driver Windows è disponibile su behringer.com; il link al driver rimanda al driver gratuito ASIO4ALL per registrare a bassa latenza.',
    ja: 'Behringer の UMC22 ページでは対応 OS を「Windows XP 以降」とし、Windows 用ドライバーは behringer.com から入手できるとしています。ドライバーのリンク先は低レイテンシー録音用の無料ドライバー ASIO4ALL です。',
    nl: 'Behringers pagina van de UMC22 noemt "Windows XP of hoger" als ondersteund en zegt dat de Windows-driver via behringer.com beschikbaar is; de driverlink verwijst naar de gratis ASIO4ALL-driver voor opnemen met lage latentie.',
    pt: 'A página da Behringer da UMC22 indica "Windows XP ou superior" e diz que o driver de Windows está disponível em behringer.com; o link do driver leva ao driver gratuito ASIO4ALL para gravar com baixa latência.',
    tr: 'Behringer\'in UMC22 sayfası "Windows XP veya üstü"nü destekli gösteriyor ve Windows sürücüsünün behringer.com\'dan alınabileceğini söylüyor; sürücü bağlantısı düşük gecikmeli kayıt için ücretsiz ASIO4ALL sürücüsüne yönlendiriyor.',
  },
  source: { label: 'Behringer: UMC22 product page', url: 'https://www.behringer.com/en/products/0805-AAJ?tab=specifications' },
};

// ---------------------------------------------------------------- HP DeskJet 2540, Windows 11

const deskjet2540W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "In HP's community, the accepted answer to whether the DeskJet 2540 works with Windows 11 points to HP's Basic Driver for the DeskJet 2540 All-in-One series on HP's support site.",
    de: 'In HPs Community verweist die akzeptierte Antwort auf die Frage, ob der DeskJet 2540 mit Windows 11 funktioniert, auf HPs Basistreiber für die DeskJet-2540-All-in-One-Serie auf HPs Support-Website.',
    fr: "Dans la communauté HP, la réponse acceptée à la question de savoir si la DeskJet 2540 fonctionne sous Windows 11 renvoie vers le pilote de base HP pour la série DeskJet 2540 All-in-One sur le site d'assistance HP.",
    es: 'En la comunidad de HP, la respuesta aceptada sobre si la DeskJet 2540 funciona con Windows 11 remite al controlador básico de HP para la serie DeskJet 2540 All-in-One en el sitio de soporte de HP.',
    it: "Nella community HP, la risposta accettata alla domanda se la DeskJet 2540 funzioni con Windows 11 rimanda al driver di base HP per la serie DeskJet 2540 All-in-One sul sito di supporto HP.",
    ja: 'HP コミュニティでは、DeskJet 2540 が Windows 11 で使えるかという質問への解決済み回答で、HP サポートサイトにある DeskJet 2540 All-in-One シリーズ用ベーシックドライバーが案内されています。',
    nl: 'In de HP-community verwijst het geaccepteerde antwoord op de vraag of de DeskJet 2540 met Windows 11 werkt naar HP\'s basisdriver voor de DeskJet 2540 All-in-One-serie op HP\'s supportsite.',
    pt: 'Na comunidade da HP, a resposta aceita sobre se a DeskJet 2540 funciona no Windows 11 indica o driver básico da HP para a série DeskJet 2540 All-in-One no site de suporte da HP.',
    tr: "HP topluluğunda DeskJet 2540'ın Windows 11 ile çalışıp çalışmadığı sorusuna verilen kabul edilmiş yanıt, HP destek sitesindeki DeskJet 2540 All-in-One serisi Temel Sürücüsü'nü gösteriyor.",
  },
  source: { label: 'HP Community: HP Deskjet 2540 compatible with Windows 11?', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/HP-Deskjet-2540-compatible-with-Windows-11/td-p/8489133' },
  reported: '2022-09',
};

// ---------------------------------------------------------------- Run

const MF832_URL = 'https://canon.jp/support/software/os?pr=5441';
const MF632_URL = 'https://canon.jp/support/software/os?pr=4631';

export const run20261230a: Device[] = [
  { slug: 'focusrite-scarlett-18i16-4th-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i16 4th Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 18i16', 'Scarlett 4th Gen'), scarlettRangeMac('Scarlett 18i16', 'Scarlett 4th Gen')] },
  { slug: 'focusrite-scarlett-18i20-4th-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 18i20 4th Gen', kind: AUDIO_KIND, reports: [scarlettRangeW11('Scarlett 18i20', 'Scarlett 4th Gen'), scarlettRangeMac('Scarlett 18i20', 'Scarlett 4th Gen')] },
  { slug: 'canon-i-sensys-mf832cdw', type: 'printers', brand: 'Canon', model: 'i-SENSYS MF832Cdw', kind: LASER_AIO, reports: [canonJpW11Listed('i-SENSYS MF832Cdw', MF832_URL), canonJpTahoeListed('i-SENSYS MF832Cdw', MF832_URL)] },
  { slug: 'canon-imageclass-mf632cdw', type: 'printers', brand: 'Canon', model: 'imageCLASS MF632Cdw', kind: LASER_AIO, reports: [canonJpW11Listed('imageCLASS MF632Cdw', MF632_URL), canonJpTahoeListed('imageCLASS MF632Cdw', MF632_URL)] },
];

export const run20261230aExtra: Record<string, Report[]> = {
  // Canon imageCLASS, macOS (Canon Asia)
  'canon-imageclass-mf244dw': [canonAsiaMacMf('imageCLASS MF244dw')],
  'canon-imageclass-mf241d': [canonAsiaMacMf('imageCLASS MF241d')],
  'canon-imageclass-mf232w': [canonAsiaMacMf('imageCLASS MF232w')],
  'canon-imageclass-mf237w': [canonAsiaMacMf('imageCLASS MF237w')],
  'canon-imageclass-mf212w': [canonAsiaMacMf('imageCLASS MF212w')],
  // Audio, Windows 11
  'behringer-umc202hd': [behringerWin('UMC202HD', 'https://www.behringer.com/en/products/0805-AAR?tab=specifications')],
  'behringer-umc22': [umc22W11],
  // HP, Windows 11
  'hp-deskjet-2540': [deskjet2540W11],
};
