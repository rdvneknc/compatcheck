// Run 2027-01-01b (depth run): three new devices, each with at least two systems: Canon PIXMA G3770 and G2770
// (Canon Asia: MP Driver pages listing Windows 11, macOS compatibility list = AirPrint on macOS 14/15/26, IJ Printer
// Driver Ver. 6.60 for Linux) and Steinberg IXO12 (Steinberg's Windows 11 and macOS Tahoe compatibility tables).
// Extra reports for existing pages: Windows 11 for HP LaserJet Pro MFP M26nw (HP Community accepted solution) and
// HP LaserJet P2055dn (HP Community, duplex problem), macOS for Native Instruments Komplete Audio 6 (MK1) (NI's
// Apple silicon table), Linux for Canon PIXMA G4010 / TS3370 / TS5370 / TS6370 (Canon's own IJ Printer Driver for
// Linux), Brother HL-L2390DW (brlaser) and five Focusrite interfaces named in the kernel's scarlett2 driver.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { INKJET_AIO } from './devices-2026-12-16b';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint } from './devices-2026-12-19a';
import { canonIjLinux } from './devices-2026-12-30b';
import { scarlettLinux } from './devices-2026-12-30c';
import { urW11, urMac } from './devices-2026-12-22b';
import { brlaserLinux } from './templates';

// ---------------------------------------------------------------- Canon PIXMA G3770 / G2770 (new)

const G3X70_LINUX_URL = 'https://asia.canon/en/support/0101175101?model=PIXMA+G3730';

// ---------------------------------------------------------------- HP LaserJet Pro MFP M26nw, Windows 11

const m26nwW11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'After upgrading to Windows 11, an M26nw owner got shrunken prints with stray lines; an HP employee\'s reply, marked as the accepted solution, pointed to HP Print and Scan Doctor, which fixed it, leaving the printer on the Microsoft IPP Class Driver (scanning was not discussed).',
    de: 'Nach dem Upgrade auf Windows 11 kamen bei einem M26nw-Besitzer verkleinerte Ausdrucke mit Streifen heraus; die als akzeptierte Lösung markierte Antwort eines HP-Mitarbeiters verwies auf HP Print and Scan Doctor, was das Problem behob – danach lief der Drucker mit dem Microsoft-IPP-Klassentreiber (Scannen war kein Thema).',
    fr: "Après la mise à niveau vers Windows 11, un propriétaire de M26nw obtenait des impressions réduites avec des traits parasites ; la réponse d'un employé HP, marquée comme solution acceptée, conseillait HP Print and Scan Doctor, qui a réglé le problème, l'imprimante utilisant ensuite le pilote de classe IPP de Microsoft (la numérisation n'a pas été abordée).",
    es: 'Tras actualizar a Windows 11, el dueño de una M26nw obtenía impresiones reducidas con rayas sueltas; la respuesta de un empleado de HP, marcada como solución aceptada, recomendó HP Print and Scan Doctor, que lo resolvió, y la impresora quedó con el controlador de clase IPP de Microsoft (no se habló del escaneo).',
    it: "Dopo l'aggiornamento a Windows 11, il proprietario di una M26nw otteneva stampe rimpicciolite con righe spurie; la risposta di un dipendente HP, segnata come soluzione accettata, indicava HP Print and Scan Doctor, che ha risolto, lasciando la stampante sul driver di classe IPP di Microsoft (la scansione non è stata trattata).",
    ja: 'Windows 11 へのアップグレード後、M26nw で縮小された印刷と余計な線が出るようになった人に、HP 社員が HP Print and Scan Doctor を案内し（解決策として承認済み）、これで直りました。その後プリンターは Microsoft IPP クラスドライバーで動作しています（スキャンについては触れられていません）。',
    nl: 'Na de upgrade naar Windows 11 kreeg een M26nw-eigenaar verkleinde afdrukken met losse strepen; het antwoord van een HP-medewerker, gemarkeerd als geaccepteerde oplossing, wees naar HP Print and Scan Doctor, wat het oploste, waarna de printer de Microsoft IPP-klassedriver gebruikte (scannen kwam niet aan bod).',
    pt: 'Depois de atualizar para o Windows 11, o dono de uma M26nw passou a ter impressões reduzidas com riscos soltos; a resposta de um funcionário da HP, marcada como solução aceita, indicou o HP Print and Scan Doctor, que resolveu, deixando a impressora com o driver de classe IPP da Microsoft (a digitalização não foi discutida).',
    tr: "Windows 11'e yükselttikten sonra bir M26nw sahibi küçülmüş ve çizgili çıktılar almaya başladı; bir HP çalışanının kabul edilen çözüm olarak işaretlenen yanıtı HP Print and Scan Doctor'ı önerdi, bu sorunu çözdü ve yazıcı Microsoft IPP Sınıf Sürücüsü ile çalışır hale geldi (tarama konuşulmadı).",
  },
  steps: {
    en: ["Download and run HP Print and Scan Doctor from HP's support site and let it repair the printer.", 'If that does not help, uninstall all HP LaserJet entries in Programs and Features, open "printui.exe /s" from the Run box, remove the HP drivers on the Drivers tab, restart and add the printer again.'],
    de: ['Lade HP Print and Scan Doctor von HPs Support-Website herunter, starte es und lass es den Drucker reparieren.', 'Hilft das nicht, deinstalliere alle HP-LaserJet-Einträge unter Programme und Features, öffne „printui.exe /s“ über Ausführen, entferne die HP-Treiber im Reiter Treiber, starte neu und füge den Drucker erneut hinzu.'],
    fr: ["Téléchargez et lancez HP Print and Scan Doctor depuis le site d'assistance HP et laissez-le réparer l'imprimante.", "Si cela ne suffit pas, désinstallez toutes les entrées HP LaserJet dans Programmes et fonctionnalités, ouvrez « printui.exe /s » via Exécuter, supprimez les pilotes HP dans l'onglet Pilotes, redémarrez et ajoutez à nouveau l'imprimante."],
    es: ['Descarga y ejecuta HP Print and Scan Doctor desde la web de soporte de HP y deja que repare la impresora.', 'Si no basta, desinstala todas las entradas HP LaserJet en Programas y características, abre «printui.exe /s» desde Ejecutar, quita los controladores HP en la pestaña Controladores, reinicia y vuelve a agregar la impresora.'],
    it: ['Scarica e avvia HP Print and Scan Doctor dal sito di supporto HP e lascia che ripari la stampante.', 'Se non basta, disinstalla tutte le voci HP LaserJet in Programmi e funzionalità, apri "printui.exe /s" da Esegui, rimuovi i driver HP nella scheda Driver, riavvia e aggiungi di nuovo la stampante.'],
    ja: ['HP のサポートサイトから HP Print and Scan Doctor をダウンロードして実行し、プリンターを修復させます。', '解決しない場合は、プログラムと機能で HP LaserJet の項目をすべてアンインストールし、「ファイル名を指定して実行」から「printui.exe /s」を開いて［ドライバー］タブで HP のドライバーを削除し、再起動してプリンターを追加し直します。'],
    nl: ['Download HP Print and Scan Doctor van HP\'s supportsite, start het en laat het de printer herstellen.', 'Helpt dat niet, verwijder dan alle HP LaserJet-items in Programma\'s en onderdelen, open "printui.exe /s" via Uitvoeren, verwijder de HP-drivers op het tabblad Stuurprogramma\'s, start opnieuw op en voeg de printer opnieuw toe.'],
    pt: ['Baixe e execute o HP Print and Scan Doctor no site de suporte da HP e deixe-o reparar a impressora.', 'Se não resolver, desinstale todas as entradas HP LaserJet em Programas e Recursos, abra "printui.exe /s" pelo Executar, remova os drivers HP na guia Drivers, reinicie e adicione a impressora de novo.'],
    tr: ["HP'nin destek sitesinden HP Print and Scan Doctor'ı indirip çalıştır ve yazıcıyı onarmasına izin ver.", 'İşe yaramazsa Programlar ve Özellikler\'den tüm HP LaserJet girişlerini kaldır, Çalıştır kutusundan "printui.exe /s" aç, Sürücüler sekmesinde HP sürücülerini sil, yeniden başlat ve yazıcıyı tekrar ekle.'],
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/MFP-M26nw-problems-with-Windows-11/m-p/8270125' },
};

// ---------------------------------------------------------------- HP LaserJet P2055dn, Windows 11 (partial)

const p2055dnW11: Report = {
  system: 'windows-11', status: 'partial',
  summary: {
    en: 'A P2055dn owner on Windows 11 could print one-sided after installing a new driver, but two-sided printing ended in a print-queue error even after the duplex unit was set to "Installed" in the printer properties, and no fix was found in the HP Community thread.',
    de: 'Ein P2055dn-Besitzer konnte unter Windows 11 nach der Installation eines neuen Treibers einseitig drucken, doppelseitiger Druck endete aber mit einem Fehler in der Druckwarteschlange – auch nachdem die Duplexeinheit in den Druckereigenschaften auf „Installiert“ gesetzt war; im Thread der HP Community fand sich keine Lösung.',
    fr: "Un propriétaire de P2055dn sous Windows 11 pouvait imprimer en recto après l'installation d'un nouveau pilote, mais l'impression recto verso se terminait par une erreur de file d'attente, même une fois l'unité recto verso réglée sur « Installée » dans les propriétés ; aucune solution n'a été trouvée dans le fil de la communauté HP.",
    es: 'El dueño de una P2055dn con Windows 11 podía imprimir a una cara tras instalar un controlador nuevo, pero la impresión a doble cara terminaba en un error de la cola de impresión incluso con la unidad dúplex marcada como «Instalada» en las propiedades, y en el hilo de la comunidad de HP no apareció solución.',
    it: "Il proprietario di una P2055dn con Windows 11 riusciva a stampare solo fronte dopo aver installato un nuovo driver, ma la stampa fronte-retro finiva con un errore della coda di stampa anche dopo aver impostato l'unità fronte-retro su \"Installata\" nelle proprietà; nella discussione della community HP non è emersa una soluzione.",
    ja: 'Windows 11 で P2055dn を使う人は、新しいドライバーを入れた後に片面印刷はできましたが、プリンターのプロパティで両面ユニットを「インストール済み」にしても両面印刷は印刷キューのエラーで止まり、HP コミュニティのスレッドでは解決策は見つかりませんでした。',
    nl: 'Een P2055dn-eigenaar met Windows 11 kon na het installeren van een nieuwe driver enkelzijdig afdrukken, maar dubbelzijdig afdrukken eindigde in een fout in de afdrukwachtrij, ook nadat de duplexeenheid in de printereigenschappen op "Geïnstalleerd" was gezet; in de thread van de HP Community kwam geen oplossing.',
    pt: 'O dono de uma P2055dn com Windows 11 conseguia imprimir só frente depois de instalar um driver novo, mas a impressão frente e verso terminava em erro na fila de impressão mesmo com a unidade duplex marcada como "Instalada" nas propriedades, e o tópico da comunidade HP não trouxe solução.',
    tr: 'Windows 11 kullanan bir P2055dn sahibi yeni bir sürücü kurduktan sonra tek taraflı yazdırabildi; ancak yazıcı özelliklerinde dupleks birimi "Yüklü" yapıldıktan sonra bile çift taraflı yazdırma yazdırma kuyruğu hatasıyla sonuçlandı ve HP Community başlığında çözüm bulunamadı.',
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/HP-LJ-P2055dn-not-duplex-printing-with-new-driver-on-Windows/m-p/9439510' },
  reported: '2025-07',
};

// ---------------------------------------------------------------- Native Instruments Komplete Audio 6 (MK1), macOS

const ka6Mk1Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Native Instruments' macOS compatibility page marks the original Komplete Audio 6 (MK1) as natively compatible with Apple silicon Macs (and under Rosetta 2); note that NI's tables for macOS 26 and 27 name only the MK2, so the MK1 is not confirmed there.",
    de: 'Die macOS-Kompatibilitätsseite von Native Instruments führt das ursprüngliche Komplete Audio 6 (MK1) als nativ kompatibel mit Apple-Silicon-Macs (und unter Rosetta 2); NIs Tabellen für macOS 26 und 27 nennen allerdings nur das MK2, dort ist das MK1 also nicht bestätigt.',
    fr: "La page de compatibilité macOS de Native Instruments indique la Komplete Audio 6 d'origine (MK1) comme compatible nativement avec les Mac Apple silicon (et sous Rosetta 2) ; attention, les tableaux de NI pour macOS 26 et 27 ne citent que la MK2, la MK1 n'y est donc pas confirmée.",
    es: 'La página de compatibilidad con macOS de Native Instruments marca la Komplete Audio 6 original (MK1) como compatible de forma nativa con los Mac con Apple silicon (y con Rosetta 2); ojo: las tablas de NI para macOS 26 y 27 solo nombran la MK2, así que allí la MK1 no está confirmada.',
    it: 'La pagina di compatibilità macOS di Native Instruments indica la Komplete Audio 6 originale (MK1) come compatibile in modo nativo con i Mac Apple silicon (e con Rosetta 2); attenzione: le tabelle NI per macOS 26 e 27 citano solo la MK2, quindi lì la MK1 non è confermata.',
    ja: 'Native Instruments の macOS 対応ページでは、初代 Komplete Audio 6（MK1）は Apple シリコン搭載 Mac にネイティブ対応（Rosetta 2 でも可）とされています。ただし macOS 26・27 の表に載っているのは MK2 だけで、MK1 はそこでは確認されていません。',
    nl: 'De macOS-compatibiliteitspagina van Native Instruments noemt de originele Komplete Audio 6 (MK1) native compatibel met Apple silicon-Macs (en onder Rosetta 2); let op: NI\'s tabellen voor macOS 26 en 27 noemen alleen de MK2, dus daar is de MK1 niet bevestigd.',
    pt: 'A página de compatibilidade com macOS da Native Instruments marca a Komplete Audio 6 original (MK1) como compatível nativamente com Macs Apple silicon (e no Rosetta 2); atenção: as tabelas da NI para o macOS 26 e 27 citam só a MK2, então ali a MK1 não está confirmada.',
    tr: "Native Instruments'ın macOS uyumluluk sayfası ilk Komplete Audio 6'yı (MK1) Apple Silicon Mac'lerle yerel olarak (ve Rosetta 2 altında) uyumlu gösteriyor; ancak NI'nin macOS 26 ve 27 tabloları yalnızca MK2'yi sayıyor, yani MK1 orada doğrulanmış değil.",
  },
  source: { label: 'Native Instruments: macOS compatibility', url: 'https://support.native-instruments.com/support/solutions/articles/69000879296-native-instruments-macos-compatibility' },
};

// ---------------------------------------------------------------- Canon PIXMA, Linux (Canon IJ Printer Driver for Linux)

const TS_LINUX_590 = 'https://asia.canon/en/support/0101048201?model=PIXMA+TS5370';
const g4010Linux = canonIjLinux('PIXMA G4010', '5.60', 'https://asia.canon/en/support/0100948801?model=PIXMA+G4010', 'Ubuntu 17.10', '2018-03');

// ---------------------------------------------------------------- exports

export const run20270101b: Device[] = [
  {
    slug: 'canon-pixma-g3770', type: 'printers', brand: 'Canon', model: 'PIXMA G3770', kind: INKJET_AIO,
    reports: [
      canonAsiaW11('PIXMA G3770', 'G3770 MP Driver Ver.1.04', 'https://asia.canon/en/support/0101163516?model=PIXMA+G3770', '2026-07'),
      canonMacAirPrint('PIXMA G3770'),
      canonIjLinux('PIXMA G3770', '6.60', G3X70_LINUX_URL, 'Ubuntu 22.10', '2023-04'),
    ],
  },
  {
    slug: 'canon-pixma-g2770', type: 'printers', brand: 'Canon', model: 'PIXMA G2770', kind: INKJET_AIO,
    reports: [
      canonAsiaW11('PIXMA G2770', 'G2770 MP Driver Ver.1.03', 'https://asia.canon/en/support/0101163414?model=PIXMA+G2770', '2026-07'),
      canonMacAirPrint('PIXMA G2770'),
      canonIjLinux('PIXMA G2770', '6.60', G3X70_LINUX_URL, 'Ubuntu 22.10', '2023-04'),
    ],
  },
  {
    slug: 'steinberg-ixo12', type: 'audio', brand: 'Steinberg', model: 'IXO12', kind: AUDIO_KIND,
    reports: [urW11('IXO12', '2.1.6'), urMac('IXO12', '3.1.7')],
  },
];

export const run20270101bExtra: Record<string, Report[]> = {
  'hp-laserjet-pro-mfp-m26nw': [m26nwW11],
  'hp-laserjet-p2055dn': [p2055dnW11],
  'native-instruments-komplete-audio-6': [ka6Mk1Mac],
  'canon-pixma-g4010': [g4010Linux],
  'canon-pixma-ts3370': [canonIjLinux('PIXMA TS3370', '5.90', TS_LINUX_590, 'Ubuntu 19.04', '2019-09')],
  'canon-pixma-ts5370': [canonIjLinux('PIXMA TS5370', '5.90', TS_LINUX_590, 'Ubuntu 19.04', '2019-09')],
  'canon-pixma-ts6370': [canonIjLinux('PIXMA TS6370', '5.90', TS_LINUX_590, 'Ubuntu 19.04', '2019-09')],
  'brother-hl-l2390dw': [brlaserLinux()],
  'focusrite-scarlett-18i8-2nd-gen': [scarlettLinux('Scarlett 18i8 2nd Gen')],
  'focusrite-scarlett-18i20-2nd-gen': [scarlettLinux('Scarlett 18i20 2nd Gen')],
  'focusrite-vocaster-two': [scarlettLinux('Vocaster Two')],
  'focusrite-clarett-plus-4pre': [scarlettLinux('Clarett+ 4Pre')],
  'focusrite-clarett-plus-8pre': [scarlettLinux('Clarett+ 8Pre')],
};
