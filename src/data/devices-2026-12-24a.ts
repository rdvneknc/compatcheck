// Run 2026-12-24a: Epson L110 / L385 / L405 / L485 ink-tank printers and WorkForce DS-310 / DS-410 / DS-530 / ES-50
// document scanners (Epson's official Windows 11 support list); Arturia MiniFuse 1 / 2 / 4 (Arturia's Windows 11
// and macOS Tahoe compatibility articles).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { epsonScannerW11 } from './devices-2026-12-13a';
import { AUDIO_KIND, epsonInkTank } from './devices-2026-12-13b';

const DOC_SCANNER: Localized<string> = { en: 'Document scanner', de: 'Dokumentenscanner', fr: 'Scanner de documents', es: 'Escáner de documentos', it: 'Scanner per documenti', ja: 'ドキュメントスキャナー', nl: 'Documentscanner', pt: 'Scanner de documentos', tr: 'Belge tarayıcı' };

// ---------------------------------------------------------------- Arturia MiniFuse (Arturia Help Center)

const ARTURIA_W11 = { label: 'Arturia: Compatibility with Windows 11', url: 'https://support.arturia.com/hc/en-us/articles/4407871884818-Compatibility-with-Windows-11' };
const ARTURIA_TAHOE = { label: 'Arturia: Compatibility macOS Tahoe', url: 'https://support.arturia.com/hc/en-us/articles/22274015764380-Compatibility-macOS-Tahoe' };

function minifuseW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Arturia says all of its hardware, audio interfaces such as the ${model} included, is fully compatible with Windows 11 on Intel and AMD PCs, while its drivers do not support Windows on ARM (e.g. Snapdragon).`,
      de: `Laut Arturia ist die gesamte Hardware, darunter Audiointerfaces wie das ${model}, auf Intel- und AMD-PCs voll mit Windows 11 kompatibel; Windows auf ARM (z. B. Snapdragon) unterstützen die Treiber nicht.`,
      fr: `Selon Arturia, tout son matériel, y compris les interfaces audio comme la ${model}, est entièrement compatible avec Windows 11 sur PC Intel et AMD, mais ses pilotes ne prennent pas en charge Windows sur ARM (Snapdragon par exemple).`,
      es: `Arturia indica que todo su hardware, incluidas interfaces de audio como la ${model}, es totalmente compatible con Windows 11 en PC Intel y AMD, aunque sus controladores no admiten Windows en ARM (p. ej., Snapdragon).`,
      it: `Secondo Arturia tutto il suo hardware, comprese interfacce audio come la ${model}, è pienamente compatibile con Windows 11 su PC Intel e AMD, mentre i driver non supportano Windows su ARM (ad es. Snapdragon).`,
      ja: `Arturia によると、${model} などのオーディオインターフェースを含む同社のハードウェアはすべて Intel・AMD の PC で Windows 11 に完全対応していますが、ARM 版 Windows（Snapdragon など）にはドライバーが対応していません。`,
      nl: `Volgens Arturia is al zijn hardware, inclusief audio-interfaces zoals de ${model}, volledig compatibel met Windows 11 op Intel- en AMD-pc's; Windows op ARM (bijv. Snapdragon) wordt door de drivers niet ondersteund.`,
      pt: `A Arturia informa que todo o seu hardware, incluindo interfaces de áudio como a ${model}, é totalmente compatível com o Windows 11 em PCs Intel e AMD, mas os drivers não suportam Windows em ARM (ex.: Snapdragon).`,
      tr: `Arturia'ya göre ${model} gibi ses kartları dahil tüm donanımları Intel ve AMD bilgisayarlarda Windows 11 ile tam uyumlu; ancak sürücüler ARM tabanlı Windows'u (ör. Snapdragon) desteklemiyor.`,
    },
    source: ARTURIA_W11,
    reported: '2026-10',
  };
}

function minifuseTahoe(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Arturia has validated its current products, hardware such as the ${model} included, on macOS 26 Tahoe; after upgrading, check that Arturia and Arturia Software Center are allowed under Login Items & Extensions.`,
      de: `Arturia hat seine aktuellen Produkte, auch Hardware wie das ${model}, unter macOS 26 Tahoe geprüft; nach dem Upgrade solltest du kontrollieren, ob Arturia und das Arturia Software Center unter Anmeldeobjekte & Erweiterungen erlaubt sind.`,
      fr: `Arturia a validé ses produits actuels, dont le matériel comme la ${model}, sous macOS 26 Tahoe ; après la mise à jour, vérifiez qu'Arturia et Arturia Software Center sont autorisés dans Ouverture et extensions.`,
      es: `Arturia ha validado sus productos actuales, incluido hardware como la ${model}, en macOS 26 Tahoe; tras actualizar, comprueba que Arturia y Arturia Software Center estén permitidos en Ítems de inicio y extensiones.`,
      it: `Arturia ha convalidato i suoi prodotti attuali, compreso hardware come la ${model}, su macOS 26 Tahoe; dopo l'aggiornamento controlla che Arturia e Arturia Software Center siano consentiti in Elementi login ed estensioni.`,
      ja: `Arturia は ${model} などのハードウェアを含む現行製品を macOS 26 Tahoe で検証済みです。アップグレード後は「ログイン項目と機能拡張」で Arturia と Arturia Software Center が許可されているか確認してください。`,
      nl: `Arturia heeft zijn huidige producten, ook hardware zoals de ${model}, gevalideerd op macOS 26 Tahoe; controleer na de upgrade of Arturia en Arturia Software Center zijn toegestaan bij Inlogonderdelen en extensies.`,
      pt: `A Arturia validou seus produtos atuais, incluindo hardware como a ${model}, no macOS 26 Tahoe; depois de atualizar, verifique se Arturia e Arturia Software Center estão permitidos em Itens de Início e Extensões.`,
      tr: `Arturia, ${model} gibi donanımlar dahil güncel ürünlerini macOS 26 Tahoe'da doğruladı; yükseltmeden sonra Arturia ve Arturia Software Center'ın Giriş Öğeleri ve Uzantılar bölümünde izinli olduğunu kontrol et.`,
    },
    source: ARTURIA_TAHOE,
    reported: '2026-02',
  };
}

// ---------------------------------------------------------------- Run

export const run20261224a: Device[] = [
  epsonInkTank('epson-l110', 'L110'),
  epsonInkTank('epson-l385', 'L385'),
  epsonInkTank('epson-l405', 'L405'),
  epsonInkTank('epson-l485', 'L485'),
  { slug: 'epson-workforce-ds-310', type: 'scanners', brand: 'Epson', model: 'WorkForce DS-310', kind: DOC_SCANNER, reports: [epsonScannerW11('WorkForce DS-310')] },
  { slug: 'epson-workforce-ds-410', type: 'scanners', brand: 'Epson', model: 'WorkForce DS-410', kind: DOC_SCANNER, reports: [epsonScannerW11('WorkForce DS-410')] },
  { slug: 'epson-workforce-ds-530', type: 'scanners', brand: 'Epson', model: 'WorkForce DS-530', kind: DOC_SCANNER, reports: [epsonScannerW11('WorkForce DS-530')] },
  { slug: 'epson-workforce-es-50', type: 'scanners', brand: 'Epson', model: 'WorkForce ES-50', kind: DOC_SCANNER, reports: [epsonScannerW11('WorkForce ES-50')] },
  { slug: 'arturia-minifuse-1', type: 'audio', brand: 'Arturia', model: 'MiniFuse 1', kind: AUDIO_KIND, reports: [minifuseW11('MiniFuse 1'), minifuseTahoe('MiniFuse 1')] },
  { slug: 'arturia-minifuse-2', type: 'audio', brand: 'Arturia', model: 'MiniFuse 2', kind: AUDIO_KIND, reports: [minifuseW11('MiniFuse 2'), minifuseTahoe('MiniFuse 2')] },
  { slug: 'arturia-minifuse-4', type: 'audio', brand: 'Arturia', model: 'MiniFuse 4', kind: AUDIO_KIND, reports: [minifuseW11('MiniFuse 4'), minifuseTahoe('MiniFuse 4')] },
];

export const run20261224aExtra: Record<string, Report[]> = {};
