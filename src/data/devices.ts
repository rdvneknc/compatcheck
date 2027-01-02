// Device compatibility data.
//
// RULES (keep the site trustworthy):
// - Every report must link to a real public source (forum post, manufacturer page, user submission).
// - Never invent a status. No report for a system = "No reports yet".
// - Steps describe what the source says worked. Drivers are only ever linked from the manufacturer.

import type { DeviceType, Lang, Status, SystemId } from '../config';
import { moreDevices, extraReports } from './devices-more';
import { batch2, batch2Extra } from './devices-batch2';
import { run20261211a, run20261211aExtra } from './devices-2026-12-11a';
import { run20261211b, run20261211bExtra } from './devices-2026-12-11b';
import { run20261211c, run20261211cExtra } from './devices-2026-12-11c';
import { run20261211d, run20261211dExtra } from './devices-2026-12-11d';
import { run20261211e, run20261211eExtra } from './devices-2026-12-11e';
import { run20261211f, run20261211fExtra } from './devices-2026-12-11f';
import { run20261212a, run20261212aExtra } from './devices-2026-12-12a';
import { run20261213a, run20261213aExtra } from './devices-2026-12-13a';
import { run20261213b, run20261213bExtra } from './devices-2026-12-13b';
import { run20261213c, run20261213cExtra } from './devices-2026-12-13c';
import { run20261214a, run20261214aExtra } from './devices-2026-12-14a';
import { run20261214b, run20261214bExtra } from './devices-2026-12-14b';
import { run20261215a, run20261215aExtra } from './devices-2026-12-15a';
import { run20261215b, run20261215bExtra } from './devices-2026-12-15b';
import { run20261216a, run20261216aExtra } from './devices-2026-12-16a';
import { run20261216b, run20261216bExtra } from './devices-2026-12-16b';
import { run20261217a, run20261217aExtra } from './devices-2026-12-17a';
import { run20261217b, run20261217bExtra } from './devices-2026-12-17b';
import { run20261218a, run20261218aExtra } from './devices-2026-12-18a';
import { run20261218b, run20261218bExtra } from './devices-2026-12-18b';
import { run20261219a, run20261219aExtra } from './devices-2026-12-19a';
import { run20261219b, run20261219bExtra } from './devices-2026-12-19b';
import { run20261220a, run20261220aExtra } from './devices-2026-12-20a';
import { run20261220b, run20261220bExtra } from './devices-2026-12-20b';
import { run20261221a, run20261221aExtra } from './devices-2026-12-21a';
import { run20261221b, run20261221bExtra } from './devices-2026-12-21b';
import { run20261222a, run20261222aExtra } from './devices-2026-12-22a';
import { run20261222b, run20261222bExtra } from './devices-2026-12-22b';
import { run20261223a, run20261223aExtra } from './devices-2026-12-23a';
import { run20261223b, run20261223bExtra } from './devices-2026-12-23b';
import { run20261224a, run20261224aExtra } from './devices-2026-12-24a';
import { run20261224b, run20261224bExtra } from './devices-2026-12-24b';
import { run20261225a, run20261225aExtra } from './devices-2026-12-25a';
import { run20261225b, run20261225bExtra } from './devices-2026-12-25b';
import { run20261226a, run20261226aExtra } from './devices-2026-12-26a';
import { run20261226b, run20261226bExtra } from './devices-2026-12-26b';
import { run20261227a, run20261227aExtra } from './devices-2026-12-27a';
import { run20261227b, run20261227bExtra } from './devices-2026-12-27b';
import { run20261228a, run20261228aExtra } from './devices-2026-12-28a';
import { run20261228b, run20261228bExtra } from './devices-2026-12-28b';
import { run20261229a, run20261229aExtra } from './devices-2026-12-29a';
import { run20261230a, run20261230aExtra } from './devices-2026-12-30a';
import { run20261230b, run20261230bExtra } from './devices-2026-12-30b';
import { run20261230c, run20261230cExtra } from './devices-2026-12-30c';
import { run20261231a, run20261231aExtra } from './devices-2026-12-31a';
import { run20261231b, run20261231bExtra } from './devices-2026-12-31b';
import { run20270101a, run20270101aExtra } from './devices-2027-01-01a';
import { run20270101b, run20270101bExtra } from './devices-2027-01-01b';
import { run20270102a, run20270102aExtra } from './devices-2027-01-02a';
import { avDevices } from './devices-av';

export type Localized<T> = Partial<Record<Lang, T>> & { en: T };

export interface Report {
  system: SystemId;
  status: Status;
  /** One-sentence summary of the situation. */
  summary: Localized<string>;
  /** What to do, in order. Optional when the summary says it all. */
  steps?: Localized<string[]>;
  source: { label: string; url: string };
  /** Month of the source post, YYYY-MM. Only when the source shows a date. */
  reported?: string;
}

export interface Device {
  slug: string;
  type: DeviceType;
  brand: string;
  model: string;
  /** Kind of device shown under the name, e.g. "All-in-one" */
  kind?: Localized<string>;
  reports: Report[];
}

const baseDevices: Device[] = [
  {
    slug: 'epson-perfection-4990-photo',
    type: 'scanners',
    brand: 'Epson',
    model: 'Perfection 4990 Photo',
    reports: [
      {
        system: 'windows-11',
        status: 'workaround',
        summary: {
          en: 'Works on Windows 11 with the Windows 7 64-bit driver installed in compatibility mode.',
          de: 'Funktioniert unter Windows 11 mit dem 64-Bit-Treiber für Windows 7 im Kompatibilitätsmodus.',
          fr: 'Fonctionne sous Windows 11 avec le pilote Windows 7 64 bits installé en mode de compatibilité.',
          es: 'Funciona en Windows 11 con el controlador de Windows 7 de 64 bits instalado en modo de compatibilidad.',
          it: 'Funziona su Windows 11 con il driver per Windows 7 a 64 bit installato in modalità compatibilità.',
          ja: 'Windows 7 64ビット用ドライバーを互換モードでインストールすると Windows 11 で動作します。',
          nl: 'Werkt op Windows 11 met het 64-bits Windows 7-stuurprogramma, geïnstalleerd in compatibiliteitsmodus.',
          pt: 'Funciona no Windows 11 com o driver de 64 bits do Windows 7 instalado em modo de compatibilidade.',
          tr: 'Windows 7 64 bit sürücüsü uyumluluk modunda kurulduğunda Windows 11\'de çalışıyor.',
        },
        steps: {
          en: [
            "Download Epson's scanner driver v3.04a for Windows 7 64-bit from Epson's support page.",
            'Right-click the installer › Properties › Compatibility, choose Windows 10 and run it as administrator.',
            'Install Epson Event Manager v3.11.77 so the scanner buttons work.',
          ],
          de: [
            'Lade Epsons Scannertreiber v3.04a für Windows 7 64-Bit von der Epson-Supportseite herunter.',
            'Rechtsklick auf das Installationsprogramm › Eigenschaften › Kompatibilität, Windows 10 wählen und als Administrator ausführen.',
            'Installiere Epson Event Manager v3.11.77, damit die Scannertasten funktionieren.',
          ],
          fr: [
            "Téléchargez le pilote de scanner Epson v3.04a pour Windows 7 64 bits sur la page d'assistance d'Epson.",
            "Clic droit sur le programme d'installation › Propriétés › Compatibilité, choisissez Windows 10 et exécutez-le en tant qu'administrateur.",
            'Installez Epson Event Manager v3.11.77 pour que les boutons du scanner fonctionnent.',
          ],
          es: [
            'Descarga el controlador de escáner de Epson v3.04a para Windows 7 de 64 bits desde la página de soporte de Epson.',
            'Haz clic derecho en el instalador › Propiedades › Compatibilidad, elige Windows 10 y ejecútalo como administrador.',
            'Instala Epson Event Manager v3.11.77 para que funcionen los botones del escáner.',
          ],
          it: [
            'Scarica il driver dello scanner Epson v3.04a per Windows 7 a 64 bit dalla pagina di supporto Epson.',
            "Clic destro sul programma di installazione › Proprietà › Compatibilità, scegli Windows 10 ed eseguilo come amministratore.",
            'Installa Epson Event Manager v3.11.77 per far funzionare i pulsanti dello scanner.',
          ],
          ja: [
            'Epson のサポートページから Windows 7 64ビット用スキャナードライバー v3.04a をダウンロードします。',
            'インストーラーを右クリック › プロパティ › 互換性 で Windows 10 を選び、管理者として実行します。',
            'スキャナーのボタンを使うために Epson Event Manager v3.11.77 をインストールします。',
          ],
          nl: [
            'Download Epsons scannerstuurprogramma v3.04a voor Windows 7 64-bit van de Epson-supportpagina.',
            'Klik met rechts op het installatieprogramma › Eigenschappen › Compatibiliteit, kies Windows 10 en voer het uit als administrator.',
            'Installeer Epson Event Manager v3.11.77 zodat de scannerknoppen werken.',
          ],
          pt: [
            'Baixe o driver de scanner da Epson v3.04a para Windows 7 64 bits na página de suporte da Epson.',
            'Clique com o botão direito no instalador › Propriedades › Compatibilidade, escolha Windows 10 e execute como administrador.',
            'Instale o Epson Event Manager v3.11.77 para que os botões do scanner funcionem.',
          ],
          tr: [
            'Epson destek sayfasından Windows 7 64 bit için tarayıcı sürücüsü v3.04a\'yı indir.',
            'Kurulum dosyasına sağ tıkla › Özellikler › Uyumluluk, Windows 10\'u seç ve yönetici olarak çalıştır.',
            'Tarayıcı düğmelerinin çalışması için Epson Event Manager v3.11.77\'yi kur.',
          ],
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/12733918' },
        reported: '2025-09',
      },
    ],
  },
  {
    slug: 'canon-canoscan-4400f',
    type: 'scanners',
    brand: 'Canon',
    model: 'CanoScan 4400F',
    reports: [
      {
        system: 'windows-11',
        status: 'workaround',
        summary: {
          en: "Canon's Windows 7/8 driver does not work on Windows 11, but the scanner works with the third-party app VueScan (paid).",
          de: 'Canons Treiber für Windows 7/8 funktioniert unter Windows 11 nicht, der Scanner läuft aber mit der Drittanbieter-App VueScan (kostenpflichtig).',
          fr: "Le pilote Windows 7/8 de Canon ne fonctionne pas sous Windows 11, mais le scanner fonctionne avec l'application tierce VueScan (payante).",
          es: 'El controlador de Canon para Windows 7/8 no funciona en Windows 11, pero el escáner funciona con la aplicación de terceros VueScan (de pago).',
          it: "Il driver Canon per Windows 7/8 non funziona su Windows 11, ma lo scanner funziona con l'app di terze parti VueScan (a pagamento).",
          ja: 'Canon の Windows 7/8 用ドライバーは Windows 11 では動作しませんが、サードパーティ製アプリ VueScan(有料)を使えばスキャナーは動作します。',
          nl: 'Canons stuurprogramma voor Windows 7/8 werkt niet op Windows 11, maar de scanner werkt met de app VueScan van een derde partij (betaald).',
          pt: 'O driver da Canon para Windows 7/8 não funciona no Windows 11, mas o scanner funciona com o aplicativo de terceiros VueScan (pago).',
          tr: 'Canon\'un Windows 7/8 sürücüsü Windows 11\'de çalışmıyor, ancak tarayıcı üçüncü taraf uygulama VueScan (ücretli) ile çalışıyor.',
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Scanners/Need-solution-for-CanoScan-4400F-not-compatible-with-Windows-11/td-p/371695/page/2' },
        reported: '2022-05',
      },
    ],
  },
  {
    slug: 'agfa-snapscan-1212u',
    type: 'scanners',
    brand: 'Agfa',
    model: 'SnapScan 1212u',
    reports: [
      {
        system: 'windows-11',
        status: 'workaround',
        summary: {
          en: 'There is no 64-bit driver for this scanner, but it works with the 64-bit version of VueScan.',
          de: 'Für diesen Scanner gibt es keinen 64-Bit-Treiber, er funktioniert aber mit der 64-Bit-Version von VueScan.',
          fr: "Il n'existe pas de pilote 64 bits pour ce scanner, mais il fonctionne avec la version 64 bits de VueScan.",
          es: 'No existe un controlador de 64 bits para este escáner, pero funciona con la versión de 64 bits de VueScan.',
          it: 'Non esiste un driver a 64 bit per questo scanner, ma funziona con la versione a 64 bit di VueScan.',
          ja: 'このスキャナー用の64ビットドライバーはありませんが、64ビット版の VueScan で動作します。',
          nl: 'Er bestaat geen 64-bits stuurprogramma voor deze scanner, maar hij werkt met de 64-bits versie van VueScan.',
          pt: 'Não há driver de 64 bits para este scanner, mas ele funciona com a versão de 64 bits do VueScan.',
          tr: 'Bu tarayıcı için 64 bit sürücü yok, ancak VueScan\'in 64 bit sürümüyle çalışıyor.',
        },
        source: { label: 'ElevenForum', url: 'https://www.elevenforum.com/t/will-legacy-scanner-driver-still-work-in-26h2.49975/' },
      },
    ],
  },
  {
    slug: 'hp-laserjet-1020-plus',
    type: 'printers',
    brand: 'HP',
    model: 'LaserJet 1020 Plus',
    reports: [
      {
        system: 'windows-11',
        status: 'works',
        summary: {
          en: 'HP offers no Windows 11 driver on its site, but the Windows 10 driver installs and works on Windows 11 22H2.',
          de: 'HP bietet auf seiner Website keinen Windows-11-Treiber an, aber der Windows-10-Treiber lässt sich unter Windows 11 22H2 installieren und funktioniert.',
          fr: "HP ne propose pas de pilote Windows 11 sur son site, mais le pilote Windows 10 s'installe et fonctionne sous Windows 11 22H2.",
          es: 'HP no ofrece controlador para Windows 11 en su web, pero el controlador de Windows 10 se instala y funciona en Windows 11 22H2.',
          it: 'HP non offre un driver per Windows 11 sul suo sito, ma il driver per Windows 10 si installa e funziona su Windows 11 22H2.',
          ja: 'HP のサイトに Windows 11 用ドライバーはありませんが、Windows 10 用ドライバーが Windows 11 22H2 でインストールでき、動作します。',
          nl: 'HP biedt op zijn site geen stuurprogramma voor Windows 11, maar het Windows 10-stuurprogramma installeert en werkt op Windows 11 22H2.',
          pt: 'A HP não oferece driver para Windows 11 em seu site, mas o driver do Windows 10 instala e funciona no Windows 11 22H2.',
          tr: 'HP sitesinde Windows 11 sürücüsü yok, ancak Windows 10 sürücüsü Windows 11 22H2\'de kuruluyor ve çalışıyor.',
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/7024049' },
        reported: '2023-04',
      },
    ],
  },
  {
    slug: 'hp-psc-1210',
    type: 'printers',
    brand: 'HP',
    model: 'PSC 1210',
    kind: { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' },
    reports: [
      {
        system: 'windows-11',
        status: 'partial',
        summary: {
          en: 'Printing works, but scanning stops with "Driver is unavailable". A suggested fix (not yet confirmed) is below.',
          de: 'Drucken funktioniert, Scannen scheitert mit „Treiber nicht verfügbar". Ein vorgeschlagener (noch unbestätigter) Lösungsweg steht unten.',
          fr: "L'impression fonctionne, mais la numérisation échoue avec « Pilote indisponible ». Une solution proposée (non confirmée) figure ci-dessous.",
          es: 'La impresión funciona, pero el escaneo falla con «Controlador no disponible». Abajo hay una solución sugerida (sin confirmar).',
          it: 'La stampa funziona, ma la scansione si blocca con «Driver non disponibile». Sotto c\'è una soluzione suggerita (non ancora confermata).',
          ja: '印刷はできますが、スキャンは「ドライバーは利用できません」で止まります。提案されている対処法(未確認)は下記のとおりです。',
          nl: 'Afdrukken werkt, maar scannen stopt met "Stuurprogramma is niet beschikbaar". Hieronder staat een voorgestelde (nog niet bevestigde) oplossing.',
          pt: 'A impressão funciona, mas a digitalização para com "Driver indisponível". Abaixo há uma solução sugerida (ainda não confirmada).',
          tr: 'Yazdırma çalışıyor, ancak tarama "Sürücü kullanılamıyor" hatasıyla duruyor. Önerilen (henüz doğrulanmamış) çözüm aşağıda.',
        },
        steps: {
          en: ["Let Windows Update search for a driver for the device.", "Install Microsoft's Windows Scan app from the Microsoft Store and scan with it instead of the HP software."],
          de: ['Lass Windows Update nach einem Treiber für das Gerät suchen.', 'Installiere die App „Windows-Scan" von Microsoft aus dem Microsoft Store und scanne damit statt mit der HP-Software.'],
          fr: ["Laissez Windows Update rechercher un pilote pour l'appareil.", "Installez l'application Windows Scan de Microsoft depuis le Microsoft Store et numérisez avec elle plutôt qu'avec le logiciel HP."],
          es: ['Deja que Windows Update busque un controlador para el dispositivo.', 'Instala la app Escáner de Windows de Microsoft desde Microsoft Store y escanea con ella en lugar del software de HP.'],
          it: ['Lascia che Windows Update cerchi un driver per il dispositivo.', "Installa l'app Scanner di Windows di Microsoft dal Microsoft Store e usa quella al posto del software HP."],
          ja: ['Windows Update でデバイスのドライバーを検索させます。', 'Microsoft Store から Microsoft の「Windows スキャン」アプリをインストールし、HP のソフトウェアの代わりにそれでスキャンします。'],
          nl: ['Laat Windows Update naar een stuurprogramma voor het apparaat zoeken.', 'Installeer de app Windows Scan van Microsoft uit de Microsoft Store en scan daarmee in plaats van met de HP-software.'],
          pt: ['Deixe o Windows Update procurar um driver para o dispositivo.', 'Instale o aplicativo Windows Scan da Microsoft pela Microsoft Store e digitalize com ele em vez do software da HP.'],
          tr: ['Windows Update\'in cihaz için sürücü aramasına izin ver.', 'Microsoft Store\'dan Microsoft\'un Windows Tarayıcı uygulamasını kur ve HP yazılımı yerine onunla tara.'],
        },
        source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/HP-PSC-1210-windows-11/m-p/9293315' },
      },
    ],
  },
  {
    slug: 'hp-officejet-pro-6975',
    type: 'printers',
    brand: 'HP',
    model: 'OfficeJet Pro 6975',
    kind: { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' },
    reports: [
      {
        system: 'windows-11',
        status: 'works',
        summary: {
          en: 'Reported as still working fine on Windows 11 version 25H2.',
          de: 'Laut Bericht funktioniert es unter Windows 11 Version 25H2 weiterhin einwandfrei.',
          fr: 'Signalé comme fonctionnant toujours parfaitement sous Windows 11 version 25H2.',
          es: 'Se informa que sigue funcionando bien en Windows 11 versión 25H2.',
          it: 'Segnalato come ancora perfettamente funzionante su Windows 11 versione 25H2.',
          ja: 'Windows 11 バージョン 25H2 でも問題なく動作していると報告されています。',
          nl: 'Gemeld als nog steeds prima werkend op Windows 11 versie 25H2.',
          pt: 'Relatado como ainda funcionando bem no Windows 11 versão 25H2.',
          tr: 'Windows 11 sürüm 25H2\'de hâlâ sorunsuz çalıştığı bildirildi.',
        },
        source: { label: 'ElevenForum', url: 'https://www.elevenforum.com/t/will-legacy-scanner-driver-still-work-in-26h2.49975/' },
      },
    ],
  },
  {
    slug: 'brother-dcp-j4110dw',
    type: 'printers',
    brand: 'Brother',
    model: 'DCP-J4110DW',
    kind: { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' },
    reports: [
      {
        system: 'macos',
        status: 'works',
        summary: {
          en: "Printing works on a MacBook Air M1 (macOS Sonoma 14.2.1) with Brother's CUPS driver 4.5.9. For scanning, one user got it working with VueScan.",
          de: 'Drucken funktioniert auf einem MacBook Air M1 (macOS Sonoma 14.2.1) mit Brothers CUPS-Treiber 4.5.9. Zum Scannen hat ein Nutzer VueScan erfolgreich verwendet.',
          fr: "L'impression fonctionne sur un MacBook Air M1 (macOS Sonoma 14.2.1) avec le pilote CUPS 4.5.9 de Brother. Pour la numérisation, un utilisateur a réussi avec VueScan.",
          es: 'La impresión funciona en un MacBook Air M1 (macOS Sonoma 14.2.1) con el controlador CUPS 4.5.9 de Brother. Para escanear, un usuario lo logró con VueScan.',
          it: 'La stampa funziona su un MacBook Air M1 (macOS Sonoma 14.2.1) con il driver CUPS 4.5.9 di Brother. Per la scansione, un utente ci è riuscito con VueScan.',
          ja: 'MacBook Air M1(macOS Sonoma 14.2.1)で Brother の CUPS ドライバー 4.5.9 を使うと印刷できます。スキャンは、あるユーザーが VueScan で動作させました。',
          nl: 'Afdrukken werkt op een MacBook Air M1 (macOS Sonoma 14.2.1) met Brothers CUPS-stuurprogramma 4.5.9. Voor scannen kreeg een gebruiker het werkend met VueScan.',
          pt: 'A impressão funciona em um MacBook Air M1 (macOS Sonoma 14.2.1) com o driver CUPS 4.5.9 da Brother. Para digitalizar, um usuário conseguiu com o VueScan.',
          tr: 'MacBook Air M1\'de (macOS Sonoma 14.2.1) Brother\'ın CUPS sürücüsü 4.5.9 ile yazdırma çalışıyor. Tarama için bir kullanıcı VueScan ile başarılı oldu.',
        },
        source: { label: 'MacRumors Forums', url: 'https://forums.macrumors.com/threads/which-driver-for-broother-printers.2415896/' },
      },
    ],
  },
];

export const devices: Device[] = [...baseDevices, ...moreDevices, ...batch2, ...run20261211a, ...run20261211b, ...run20261211c, ...run20261211d, ...run20261211e, ...run20261211f, ...run20261212a, ...run20261213a, ...run20261213b, ...run20261213c, ...run20261214a, ...run20261214b, ...run20261215a, ...run20261215b, ...run20261216a, ...run20261216b, ...run20261217a, ...run20261217b, ...run20261218a, ...run20261218b, ...run20261219a, ...run20261219b, ...run20261220a, ...run20261220b, ...run20261221a, ...run20261221b, ...run20261222a, ...run20261222b, ...run20261223a, ...run20261223b, ...run20261224a, ...run20261224b, ...run20261225a, ...run20261225b, ...run20261226a, ...run20261226b, ...run20261227a, ...run20261227b, ...run20261228a, ...run20261228b, ...run20261229a, ...run20261230a, ...run20261230b, ...run20261230c, ...run20261231a, ...run20261231b, ...run20270101a, ...run20270101b, ...run20270102a, ...avDevices].map((d) => {
  const extra = [...(extraReports[d.slug] ?? []), ...(batch2Extra[d.slug] ?? []), ...(run20261211aExtra[d.slug] ?? []), ...(run20261211bExtra[d.slug] ?? []), ...(run20261211cExtra[d.slug] ?? []), ...(run20261211dExtra[d.slug] ?? []), ...(run20261211eExtra[d.slug] ?? []), ...(run20261211fExtra[d.slug] ?? []), ...(run20261212aExtra[d.slug] ?? []), ...(run20261213aExtra[d.slug] ?? []), ...(run20261213bExtra[d.slug] ?? []), ...(run20261213cExtra[d.slug] ?? []), ...(run20261214aExtra[d.slug] ?? []), ...(run20261214bExtra[d.slug] ?? []), ...(run20261215aExtra[d.slug] ?? []), ...(run20261215bExtra[d.slug] ?? []), ...(run20261216aExtra[d.slug] ?? []), ...(run20261216bExtra[d.slug] ?? []), ...(run20261217aExtra[d.slug] ?? []), ...(run20261217bExtra[d.slug] ?? []), ...(run20261218aExtra[d.slug] ?? []), ...(run20261218bExtra[d.slug] ?? []), ...(run20261219aExtra[d.slug] ?? []), ...(run20261219bExtra[d.slug] ?? []), ...(run20261220aExtra[d.slug] ?? []), ...(run20261220bExtra[d.slug] ?? []), ...(run20261221aExtra[d.slug] ?? []), ...(run20261221bExtra[d.slug] ?? []), ...(run20261222aExtra[d.slug] ?? []), ...(run20261222bExtra[d.slug] ?? []), ...(run20261223aExtra[d.slug] ?? []), ...(run20261223bExtra[d.slug] ?? []), ...(run20261224aExtra[d.slug] ?? []), ...(run20261224bExtra[d.slug] ?? []), ...(run20261225aExtra[d.slug] ?? []), ...(run20261225bExtra[d.slug] ?? []), ...(run20261226aExtra[d.slug] ?? []), ...(run20261226bExtra[d.slug] ?? []), ...(run20261227aExtra[d.slug] ?? []), ...(run20261227bExtra[d.slug] ?? []), ...(run20261228aExtra[d.slug] ?? []), ...(run20261228bExtra[d.slug] ?? []), ...(run20261229aExtra[d.slug] ?? []), ...(run20261230aExtra[d.slug] ?? []), ...(run20261230bExtra[d.slug] ?? []), ...(run20261230cExtra[d.slug] ?? []), ...(run20261231aExtra[d.slug] ?? []), ...(run20261231bExtra[d.slug] ?? []), ...(run20270101aExtra[d.slug] ?? []), ...(run20270101bExtra[d.slug] ?? []), ...(run20270102aExtra[d.slug] ?? [])];
  return extra.length ? { ...d, reports: [...d.reports, ...extra] } : d;
});

// Fail the build on duplicate slugs.
const seen = new Set<string>();
for (const d of devices) {
  if (seen.has(d.slug)) throw new Error('Duplicate device slug: ' + d.slug);
  seen.add(d.slug);
}
