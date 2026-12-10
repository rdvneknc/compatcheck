// Batch 1 of additional devices. Same rules as devices.ts: every report has a real source.

import type { Device, Localized } from './devices';
import { hpNoWin11, officialWin11, saneLinux } from './templates';

const AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const FILM: Localized<string> = { en: 'Photo & film scanner', de: 'Foto- und Filmscanner', fr: 'Scanner photo et film', es: 'Escáner de fotos y negativos', it: 'Scanner per foto e pellicole', ja: 'フォト・フィルムスキャナー', nl: 'Foto- en filmscanner', pt: 'Scanner de fotos e filmes', tr: 'Fotoğraf ve film tarayıcı' };

const sane = (
  slug: string, brand: string, model: string, backend: string,
  rating: Parameters<typeof saneLinux>[1], kind?: Localized<string>,
): Device => ({ slug, type: 'scanners', brand, model, kind, reports: [saneLinux(backend, rating)] });

const CANON_LIDE110 = 'https://www.usa.canon.com/internet/portal/us/home/support/details/scanners/photo-scanner/canoscan-lide-110';
const CANON_LIDE300 = 'https://www.usa.canon.com/support/p/canoscan-lide-300';

export const moreDevices: Device[] = [
  // ---------- Canon scanners ----------
  {
    slug: 'canon-canoscan-lide-25', type: 'scanners', brand: 'Canon', model: 'CanoScan LiDE 25',
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: 'Canon has retired this model and offers no Windows 11 driver, but users report it works with ABBYY FineReader, which brings its own scanner driver.',
          de: 'Canon hat das Modell eingestellt und bietet keinen Windows-11-Treiber an. Nutzer berichten aber, dass es mit ABBYY FineReader funktioniert, das einen eigenen Scannertreiber mitbringt.',
          fr: "Canon a retiré ce modèle et ne propose pas de pilote Windows 11, mais des utilisateurs indiquent qu'il fonctionne avec ABBYY FineReader, qui fournit son propre pilote.",
          es: 'Canon ha retirado este modelo y no ofrece controlador para Windows 11, pero algunos usuarios dicen que funciona con ABBYY FineReader, que incluye su propio controlador.',
          it: 'Canon ha ritirato questo modello e non offre driver per Windows 11, ma alcuni utenti riferiscono che funziona con ABBYY FineReader, che include un proprio driver.',
          ja: 'Canon はこの機種のサポートを終了しており Windows 11 用ドライバーはありませんが、独自のスキャナードライバーを含む ABBYY FineReader で動作したという報告があります。',
          nl: 'Canon heeft dit model uit het assortiment gehaald en biedt geen Windows 11-driver, maar gebruikers melden dat hij werkt met ABBYY FineReader, dat een eigen scannerdriver meebrengt.',
          pt: 'A Canon descontinuou este modelo e não oferece driver para Windows 11, mas utilizadores relatam que funciona com o ABBYY FineReader, que traz o seu próprio driver.',
          tr: 'Canon bu modelin desteğini bitirdi ve Windows 11 sürücüsü sunmuyor; ancak kullanıcılar kendi tarayıcı sürücüsüyle gelen ABBYY FineReader ile çalıştığını bildiriyor.',
        },
        steps: {
          en: ['Install ABBYY FineReader (paid software with a trial) on the Windows 11 PC.', 'Connect the scanner by USB and choose it as the scan source inside FineReader.'],
          de: ['Installiere ABBYY FineReader (kostenpflichtig, mit Testversion) auf dem Windows-11-PC.', 'Schließe den Scanner per USB an und wähle ihn in FineReader als Scanquelle.'],
          fr: ["Installez ABBYY FineReader (logiciel payant avec version d'essai) sur le PC Windows 11.", 'Branchez le scanner en USB et choisissez-le comme source dans FineReader.'],
          es: ['Instala ABBYY FineReader (de pago, con versión de prueba) en el PC con Windows 11.', 'Conecta el escáner por USB y elígelo como origen de escaneo en FineReader.'],
          it: ['Installa ABBYY FineReader (a pagamento, con versione di prova) sul PC Windows 11.', 'Collega lo scanner via USB e sceglilo come sorgente in FineReader.'],
          ja: ['Windows 11 の PC に ABBYY FineReader（有料、試用版あり）をインストールします。', 'スキャナーを USB で接続し、FineReader でスキャン元として選びます。'],
          nl: ['Installeer ABBYY FineReader (betaald, met proefversie) op de Windows 11-pc.', 'Sluit de scanner aan via USB en kies hem in FineReader als scanbron.'],
          pt: ['Instale o ABBYY FineReader (pago, com versão de avaliação) no PC com Windows 11.', 'Ligue o scanner por USB e escolha-o como origem no FineReader.'],
          tr: ['Windows 11 bilgisayara ABBYY FineReader\'ı kur (ücretli, deneme sürümü var).', 'Tarayıcıyı USB ile bağla ve FineReader içinde tarama kaynağı olarak seç.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Scanners/CanoScan-LiDE-25-Windows-11-Driver-Availability/m-p/437688' },
        reported: '2024-01',
      },
      saneLinux('plustek', 'good'),
    ],
  },
  sane('canon-canoscan-lide-20', 'Canon', 'CanoScan LiDE 20', 'plustek', 'complete'),
  sane('canon-canoscan-lide-30', 'Canon', 'CanoScan LiDE 30', 'plustek', 'complete'),
  sane('canon-canoscan-lide-35', 'Canon', 'CanoScan LiDE 35', 'genesys', 'good'),
  sane('canon-canoscan-lide-60', 'Canon', 'CanoScan LiDE 60', 'genesys', 'good'),
  sane('canon-canoscan-lide-100', 'Canon', 'CanoScan LiDE 100', 'genesys', 'complete'),
  {
    slug: 'canon-canoscan-lide-110', type: 'scanners', brand: 'Canon', model: 'CanoScan LiDE 110',
    reports: [officialWin11('Canon U.S.A. support', CANON_LIDE110), saneLinux('genesys', 'complete')],
  },
  sane('canon-canoscan-lide-120', 'Canon', 'CanoScan LiDE 120', 'genesys', 'complete'),
  sane('canon-canoscan-lide-210', 'Canon', 'CanoScan LiDE 210', 'genesys', 'complete'),
  sane('canon-canoscan-lide-220', 'Canon', 'CanoScan LiDE 220', 'genesys', 'complete'),
  {
    slug: 'canon-canoscan-lide-300', type: 'scanners', brand: 'Canon', model: 'CanoScan LiDE 300',
    reports: [officialWin11('Canon U.S.A. support', CANON_LIDE300), saneLinux('pixma', 'complete')],
  },
  sane('canon-canoscan-lide-400', 'Canon', 'CanoScan LiDE 400', 'pixma', 'complete'),
  {
    slug: 'canon-canoscan-lide-500f', type: 'scanners', brand: 'Canon', model: 'CanoScan LiDE 500F',
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: 'The original software fails with "Unable to open TWAIN source", but a user got it scanning on Windows 11 with Canon\'s CanoScan Toolbox.',
          de: 'Die Originalsoftware scheitert mit „Unable to open TWAIN source“, ein Nutzer konnte unter Windows 11 aber mit Canons CanoScan Toolbox scannen.',
          fr: "Le logiciel d'origine échoue avec « Unable to open TWAIN source », mais un utilisateur a pu numériser sous Windows 11 avec CanoScan Toolbox de Canon.",
          es: 'El software original falla con «Unable to open TWAIN source», pero un usuario consiguió escanear en Windows 11 con CanoScan Toolbox de Canon.',
          it: 'Il software originale dà l\'errore "Unable to open TWAIN source", ma un utente è riuscito a scansionare su Windows 11 con CanoScan Toolbox di Canon.',
          ja: '付属ソフトは「Unable to open TWAIN source」エラーになりますが、Canon の CanoScan Toolbox を使って Windows 11 でスキャンできたという報告があります。',
          nl: 'De originele software geeft "Unable to open TWAIN source", maar een gebruiker kon op Windows 11 scannen met Canons CanoScan Toolbox.',
          pt: 'O software original falha com "Unable to open TWAIN source", mas um utilizador conseguiu digitalizar no Windows 11 com o CanoScan Toolbox da Canon.',
          tr: 'Orijinal yazılım "Unable to open TWAIN source" hatası veriyor; ancak bir kullanıcı Canon\'un CanoScan Toolbox programıyla Windows 11\'de tarama yapabildi.',
        },
        steps: {
          en: ['Download CanoScan Toolbox for this model from Canon\'s support site and install it.', 'Scan to PDF from Toolbox. For photos, Toolbox needs another program set as the destination.'],
          de: ['Lade CanoScan Toolbox für dieses Modell von Canons Support-Seite herunter und installiere es.', 'Scanne aus der Toolbox als PDF. Für Fotos braucht die Toolbox ein anderes Programm als Ziel.'],
          fr: ["Téléchargez CanoScan Toolbox pour ce modèle sur le site d'assistance de Canon et installez-le.", 'Numérisez en PDF depuis Toolbox. Pour les photos, Toolbox doit envoyer l\'image vers un autre programme.'],
          es: ['Descarga CanoScan Toolbox para este modelo desde el sitio de soporte de Canon e instálalo.', 'Escanea a PDF desde Toolbox. Para fotos, Toolbox necesita otro programa como destino.'],
          it: ['Scarica CanoScan Toolbox per questo modello dal sito di supporto Canon e installalo.', 'Scansiona in PDF da Toolbox. Per le foto, Toolbox richiede un altro programma come destinazione.'],
          ja: ['Canon のサポートサイトからこの機種用の CanoScan Toolbox をダウンロードしてインストールします。', 'Toolbox から PDF にスキャンします。写真の場合は、送り先として別のプログラムの設定が必要です。'],
          nl: ['Download CanoScan Toolbox voor dit model van Canons supportsite en installeer het.', 'Scan vanuit Toolbox naar pdf. Voor foto\'s heeft Toolbox een ander programma als bestemming nodig.'],
          pt: ['Transfira o CanoScan Toolbox para este modelo do site de suporte da Canon e instale-o.', 'Digitalize para PDF a partir do Toolbox. Para fotos, o Toolbox precisa de outro programa como destino.'],
          tr: ['Bu model için CanoScan Toolbox\'ı Canon destek sitesinden indirip kur.', 'Toolbox ile PDF\'e tara. Fotoğraflar için Toolbox\'ın hedef olarak başka bir program seçmesi gerekiyor.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Scanners/CanoScan-LiDE-500F-with-Windows-11-Can-Not-Scan/m-p/457774' },
      },
      saneLinux('none', 'unsupported'),
    ],
  },
  sane('canon-canoscan-5600f', 'Canon', 'CanoScan 5600F', 'genesys', 'complete', FILM),
  sane('canon-canoscan-8800f', 'Canon', 'CanoScan 8800F', 'pixma', 'complete', FILM),
  sane('canon-canoscan-9000f', 'Canon', 'CanoScan 9000F', 'pixma', 'complete', FILM),
  sane('canon-canoscan-9000f-mark-ii', 'Canon', 'CanoScan 9000F Mark II', 'pixma', 'complete', FILM),

  // ---------- Epson scanners ----------
  sane('epson-perfection-1650-photo', 'Epson', 'Perfection 1650 Photo', 'epson2', 'good'),
  sane('epson-perfection-2480-photo', 'Epson', 'Perfection 2480 Photo', 'snapscan', 'good'),
  sane('epson-perfection-v700-photo', 'Epson', 'Perfection V700 Photo', 'epson2', 'good', FILM),
  sane('epson-perfection-v750-photo', 'Epson', 'Perfection V750 Photo', 'epson2', 'good', FILM),
  sane('epson-perfection-v800-photo', 'Epson', 'Perfection V800 Photo', 'epson2', 'good', FILM),
  sane('epson-perfection-v850-pro', 'Epson', 'Perfection V850 Pro', 'epson2', 'good', FILM),

  // ---------- HP scanners ----------
  sane('hp-scanjet-g2410', 'HP', 'ScanJet G2410', 'genesys', 'basic'),
  sane('hp-scanjet-g3010', 'HP', 'ScanJet G3010', 'hp3900', 'basic'),
  sane('hp-scanjet-g4050', 'HP', 'ScanJet G4050', 'genesys', 'good', FILM),
  sane('hp-scanjet-4370', 'HP', 'ScanJet 4370', 'hp3900', 'basic'),
  sane('hp-scanjet-5590', 'HP', 'ScanJet 5590', 'hp5590', 'complete'),

  // ---------- HP printers ----------
  {
    slug: 'hp-laserjet-1020', type: 'printers', brand: 'HP', model: 'LaserJet 1020',
    reports: [
      {
        system: 'windows-11', status: 'broken',
        summary: {
          en: 'HP ended support for the LaserJet 1020 in February 2016 and does not support it on Windows 11; users report it stops working there.',
          de: 'HP hat den Support für den LaserJet 1020 im Februar 2016 eingestellt und unterstützt ihn unter Windows 11 nicht; Nutzer berichten, dass er dort nicht mehr funktioniert.',
          fr: "HP a cessé de prendre en charge la LaserJet 1020 en février 2016 et ne la prend pas en charge sous Windows 11 ; des utilisateurs signalent qu'elle n'y fonctionne plus.",
          es: 'HP dejó de dar soporte a la LaserJet 1020 en febrero de 2016 y no la admite en Windows 11; algunos usuarios dicen que deja de funcionar.',
          it: 'HP ha terminato il supporto per la LaserJet 1020 a febbraio 2016 e non la supporta su Windows 11; alcuni utenti segnalano che smette di funzionare.',
          ja: 'HP は 2016 年 2 月に LaserJet 1020 のサポートを終了しており、Windows 11 には対応していません。Windows 11 では動かなくなったという報告があります。',
          nl: 'HP stopte in februari 2016 met de ondersteuning van de LaserJet 1020 en ondersteunt hem niet op Windows 11; gebruikers melden dat hij daar niet meer werkt.',
          pt: 'A HP encerrou o suporte à LaserJet 1020 em fevereiro de 2016 e não a suporta no Windows 11; utilizadores relatam que deixa de funcionar.',
          tr: 'HP, LaserJet 1020 desteğini Şubat 2016\'da bitirdi ve Windows 11\'de desteklemiyor; kullanıcılar Windows 11\'de çalışmadığını bildiriyor.',
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/7866314' },
        reported: '2024-11',
      },
    ],
  },
  { slug: 'hp-laserjet-1018', type: 'printers', brand: 'HP', model: 'LaserJet 1018', reports: [hpNoWin11('https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Printer-set-up-Laser-jet-1018/td-p/8627693')] },
  { slug: 'hp-laserjet-p1006', type: 'printers', brand: 'HP', model: 'LaserJet P1006', reports: [hpNoWin11('https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/HP-LaserJet-P1006-printer/m-p/8317321')] },
  { slug: 'hp-laserjet-pro-m1212nf-mfp', type: 'printers', brand: 'HP', model: 'LaserJet Pro M1212nf MFP', kind: AIO, reports: [hpNoWin11('https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/is-the-LaserJet-M1212nf-MFP-compatible-with-Windows-11-What/m-p/8620279')] },
  { slug: 'hp-laserjet-pro-mfp-m127fw', type: 'printers', brand: 'HP', model: 'LaserJet Pro MFP M127fw', kind: AIO, reports: [hpNoWin11('https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/HP-LASERJET-PRO-MFP-M127FW/td-p/8348819')] },
  {
    slug: 'hp-laserjet-pro-400-color-m451nw', type: 'printers', brand: 'HP', model: 'LaserJet Pro 400 color M451nw',
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: 'The printer\'s own software is not supported on Windows 11, but HP lists its Universal Print Drivers for this model under Windows 11.',
          de: 'Die eigene Software des Druckers wird unter Windows 11 nicht unterstützt, HP führt für dieses Modell unter Windows 11 aber seine Universal Print Drivers.',
          fr: "Le logiciel propre à l'imprimante n'est pas pris en charge sous Windows 11, mais HP propose ses pilotes Universal Print Driver pour ce modèle sous Windows 11.",
          es: 'El software propio de la impresora no es compatible con Windows 11, pero HP ofrece sus Universal Print Drivers para este modelo en Windows 11.',
          it: 'Il software della stampante non è supportato su Windows 11, ma HP elenca i suoi Universal Print Driver per questo modello sotto Windows 11.',
          ja: 'プリンター専用ソフトは Windows 11 に非対応ですが、HP はこの機種の Windows 11 向けに Universal Print Driver を提供しています。',
          nl: 'De eigen software van de printer wordt op Windows 11 niet ondersteund, maar HP biedt voor dit model onder Windows 11 zijn Universal Print Drivers aan.',
          pt: 'O software próprio da impressora não é suportado no Windows 11, mas a HP lista os seus Universal Print Drivers para este modelo no Windows 11.',
          tr: 'Yazıcının kendi yazılımı Windows 11\'de desteklenmiyor; ancak HP bu model için Windows 11 altında Universal Print Driver sürücülerini sunuyor.',
        },
        steps: {
          en: ['Open HP\'s "Software and drivers" page for the LaserJet Pro 400 color M451 series.', 'Set the operating system to Windows 11.', 'Download and install the HP Universal Print Driver listed there.'],
          de: ['Öffne HPs Seite „Software und Treiber“ für die LaserJet Pro 400 color M451-Serie.', 'Stelle das Betriebssystem auf Windows 11.', 'Lade den dort aufgeführten HP Universal Print Driver herunter und installiere ihn.'],
          fr: ['Ouvrez la page « Logiciels et pilotes » de HP pour la série LaserJet Pro 400 color M451.', "Choisissez Windows 11 comme système d'exploitation.", 'Téléchargez et installez le pilote HP Universal Print Driver proposé.'],
          es: ['Abre la página «Software y controladores» de HP para la serie LaserJet Pro 400 color M451.', 'Elige Windows 11 como sistema operativo.', 'Descarga e instala el HP Universal Print Driver que aparece.'],
          it: ['Apri la pagina "Software e driver" di HP per la serie LaserJet Pro 400 color M451.', 'Imposta Windows 11 come sistema operativo.', "Scarica e installa l'HP Universal Print Driver indicato."],
          ja: ['HP の LaserJet Pro 400 color M451 シリーズの「ソフトウェアとドライバー」ページを開きます。', 'OS を Windows 11 に設定します。', '表示される HP Universal Print Driver をダウンロードしてインストールします。'],
          nl: ['Open HP\'s pagina "Software en drivers" voor de LaserJet Pro 400 color M451-serie.', 'Kies Windows 11 als besturingssysteem.', 'Download en installeer de vermelde HP Universal Print Driver.'],
          pt: ['Abra a página "Software e drivers" da HP para a série LaserJet Pro 400 color M451.', 'Escolha Windows 11 como sistema operativo.', 'Transfira e instale o HP Universal Print Driver indicado.'],
          tr: ['HP\'nin LaserJet Pro 400 color M451 serisi için "Yazılım ve sürücüler" sayfasını aç.', 'İşletim sistemini Windows 11 olarak seç.', 'Orada listelenen HP Universal Print Driver\'ı indirip kur.'],
        },
        source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Printer-setting-does-not-work-with-Windows-11/m-p/8289184' },
      },
    ],
  },
];

/** Linux reports to add to devices already defined in devices.ts. */
export const extraReports: Record<string, ReturnType<typeof saneLinux>[]> = {
  'epson-perfection-4990-photo': [saneLinux('epson2', 'good')],
  'agfa-snapscan-1212u': [saneLinux('snapscan', 'good')],
};
