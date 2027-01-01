// Run 2027-01-01a (depth run): three new Canon imageCLASS laser all-in-ones (MF217w, MF216n, MF215), each with
// Windows 11, macOS and Linux taken from Canon Asia's own driver pages (Windows 64-bit MFDrivers listing Windows 11,
// MF Printer Driver & Utilities for Mac V10.11.14 for macOS 11.7.11–27.2.1, and the UFR II/UFRII LT Printer Driver
// for Linux V6.40).
// Extra reports for existing pages: Windows 11 for four HP pages that only had a Linux report (ScanJet 4370,
// ScanJet G3010, LaserJet 1320, DeskJet F2480; HP Community), Linux for eight Canon imageCLASS MF models named in
// Canon's UFR II/UFRII LT Linux driver V6.40, and Linux for three Behringer U-Phoria interfaces that have their own
// entries in the Linux kernel's USB audio quirk table.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { LASER_AIO } from './devices-2026-12-16b';

// ---------------------------------------------------------------- Canon imageCLASS MF, shared

const CANON_LINUX_UFRII_640 = { label: 'Canon Asia: UFR II/UFRII LT Printer Driver for Linux V6.40', url: 'https://asia.canon/en/support/0100924010?model=5120B007' };
const CANON_MAC_MF = { label: 'Canon Asia: MF Printer Driver & Utilities for Mac V10.11.14', url: 'https://asia.canon/en/support/0101318901?model=imageCLASS+MF217w' };

function canonMfLinux(model: string): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `Canon's own UFR II/UFRII LT printer driver for Linux (V6.40, updated November 2026) names the ${model} among its supported models; it is a CUPS driver for 64-bit, ARM and MIPS Linux and covers printing (Canon's page does not cover scanning).`,
      de: `Canons eigener UFR-II/UFRII-LT-Druckertreiber für Linux (V6.40, aktualisiert im November 2026) führt den ${model} unter den unterstützten Modellen; es ist ein CUPS-Treiber für 64-Bit-, ARM- und MIPS-Linux und deckt das Drucken ab (zum Scannen sagt Canons Seite nichts).`,
      fr: `Le pilote d'impression UFR II/UFRII LT de Canon pour Linux (V6.40, mis à jour en novembre 2026) cite le ${model} parmi les modèles pris en charge ; c'est un pilote CUPS pour Linux 64 bits, ARM et MIPS qui couvre l'impression (la page de Canon ne parle pas de la numérisation).`,
      es: `El controlador de impresión UFR II/UFRII LT de Canon para Linux (V6.40, actualizado en noviembre de 2026) incluye la ${model} entre los modelos compatibles; es un controlador CUPS para Linux de 64 bits, ARM y MIPS y cubre la impresión (la página de Canon no trata el escaneo).`,
      it: `Il driver di stampa UFR II/UFRII LT di Canon per Linux (V6.40, aggiornato a novembre 2026) elenca la ${model} tra i modelli supportati; è un driver CUPS per Linux a 64 bit, ARM e MIPS e copre la stampa (la pagina Canon non parla della scansione).`,
      ja: `キヤノン純正の Linux 用 UFR II/UFRII LT プリンタードライバー（V6.40、2026 年 11 月更新）は対応機種に ${model} を挙げています。64 ビット・ARM・MIPS の Linux 向け CUPS ドライバーで、対象は印刷です（スキャンについてはキヤノンのページに記載がありません）。`,
      nl: `Canons eigen UFR II/UFRII LT-printerdriver voor Linux (V6.40, bijgewerkt in november 2026) noemt de ${model} bij de ondersteunde modellen; het is een CUPS-driver voor 64-bit-, ARM- en MIPS-Linux en dekt afdrukken (over scannen zegt Canons pagina niets).`,
      pt: `O driver de impressão UFR II/UFRII LT da própria Canon para Linux (V6.40, atualizado em novembro de 2026) inclui a ${model} entre os modelos suportados; é um driver CUPS para Linux de 64 bits, ARM e MIPS e cobre a impressão (a página da Canon não trata da digitalização).`,
      tr: `Canon'un kendi Linux UFR II/UFRII LT yazıcı sürücüsü (V6.40, Kasım 2026'da güncellendi), ${model} modelini desteklenen modeller arasında sayıyor; 64 bit, ARM ve MIPS Linux için bir CUPS sürücüsü ve yazdırmayı kapsıyor (Canon'un sayfası taramadan söz etmiyor).`,
    },
    source: CANON_LINUX_UFRII_640,
    reported: '2026-11',
  };
}

function canonMfMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Canon's MF Printer Driver & Utilities for Mac V10.11.14 (updated November 2026) lists the ${model} and covers macOS 11.7.11 through macOS 27.2.1; Canon also offers a matching scanner driver for the same macOS range.`,
      de: `Canons MF Printer Driver & Utilities für Mac V10.11.14 (aktualisiert im November 2026) führt den ${model} und deckt macOS 11.7.11 bis macOS 27.2.1 ab; für denselben macOS-Bereich bietet Canon auch einen passenden Scannertreiber an.`,
      fr: `Le MF Printer Driver & Utilities pour Mac V10.11.14 de Canon (mis à jour en novembre 2026) cite le ${model} et couvre macOS 11.7.11 à macOS 27.2.1 ; Canon propose aussi un pilote de scanner pour les mêmes versions de macOS.`,
      es: `El MF Printer Driver & Utilities para Mac V10.11.14 de Canon (actualizado en noviembre de 2026) incluye la ${model} y cubre de macOS 11.7.11 a macOS 27.2.1; Canon también ofrece un controlador de escáner para las mismas versiones de macOS.`,
      it: `Il pacchetto MF Printer Driver & Utilities per Mac V10.11.14 di Canon (aggiornato a novembre 2026) elenca la ${model} e copre da macOS 11.7.11 a macOS 27.2.1; Canon offre anche un driver scanner per le stesse versioni di macOS.`,
      ja: `キヤノンの Mac 用 MF Printer Driver & Utilities V10.11.14（2026 年 11 月更新）は ${model} を対象機種に含み、macOS 11.7.11 から macOS 27.2.1 までに対応しています。同じ macOS 範囲向けのスキャナードライバーも提供されています。`,
      nl: `Canons MF Printer Driver & Utilities voor Mac V10.11.14 (bijgewerkt in november 2026) noemt de ${model} en dekt macOS 11.7.11 tot en met macOS 27.2.1; Canon biedt voor dezelfde macOS-versies ook een scannerdriver.`,
      pt: `O MF Printer Driver & Utilities para Mac V10.11.14 da Canon (atualizado em novembro de 2026) inclui a ${model} e cobre do macOS 11.7.11 ao macOS 27.2.1; a Canon também oferece um driver de scanner para as mesmas versões do macOS.`,
      tr: `Canon'un Mac için MF Printer Driver & Utilities V10.11.14 paketi (Kasım 2026'da güncellendi), ${model} modelini listeliyor ve macOS 11.7.11'den macOS 27.2.1'e kadar olan sürümleri kapsıyor; Canon aynı macOS aralığı için bir tarayıcı sürücüsü de sunuyor.`,
    },
    source: CANON_MAC_MF,
    reported: '2026-11',
  };
}

function canonMfW11(model: string, label: string, url: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Canon's Windows 64-bit MFDrivers package for the ${model} (UFR II printer driver V21.20 and ScanGear V11.3, updated November 2026) lists Windows 11 first among its supported systems, so printing and scanning are covered by Canon's own driver.`,
      de: `Canons 64-Bit-MFDrivers-Paket für Windows für den ${model} (UFR-II-Druckertreiber V21.20 und ScanGear V11.3, aktualisiert im November 2026) nennt Windows 11 als erstes unterstütztes System; Drucken und Scannen sind also mit Canons eigenem Treiber abgedeckt.`,
      fr: `Le pack MFDrivers Windows 64 bits de Canon pour le ${model} (pilote d'impression UFR II V21.20 et ScanGear V11.3, mis à jour en novembre 2026) place Windows 11 en tête des systèmes pris en charge : impression et numérisation sont donc couvertes par le pilote de Canon.`,
      es: `El paquete MFDrivers de Canon para Windows de 64 bits de la ${model} (controlador de impresión UFR II V21.20 y ScanGear V11.3, actualizado en noviembre de 2026) pone Windows 11 en primer lugar entre los sistemas compatibles, así que impresión y escaneo quedan cubiertos con el controlador de Canon.`,
      it: `Il pacchetto MFDrivers di Canon per Windows a 64 bit della ${model} (driver di stampa UFR II V21.20 e ScanGear V11.3, aggiornato a novembre 2026) indica Windows 11 per primo tra i sistemi supportati, quindi stampa e scansione sono coperte dal driver Canon.`,
      ja: `キヤノンの ${model} 用 Windows 64 ビット版 MFDrivers（UFR II プリンタードライバー V21.20・ScanGear V11.3、2026 年 11 月更新）は対応 OS の最初に Windows 11 を挙げており、印刷とスキャンの両方がキヤノン純正ドライバーでカバーされています。`,
      nl: `Canons 64-bits MFDrivers-pakket voor Windows voor de ${model} (UFR II-printerdriver V21.20 en ScanGear V11.3, bijgewerkt in november 2026) noemt Windows 11 als eerste ondersteund systeem, dus afdrukken en scannen worden gedekt door Canons eigen driver.`,
      pt: `O pacote MFDrivers da Canon para Windows 64 bits da ${model} (driver de impressão UFR II V21.20 e ScanGear V11.3, atualizado em novembro de 2026) coloca o Windows 11 em primeiro lugar entre os sistemas suportados, então impressão e digitalização ficam cobertas pelo driver da própria Canon.`,
      tr: `Canon'un ${model} için Windows 64 bit MFDrivers paketi (UFR II yazıcı sürücüsü V21.20 ve ScanGear V11.3, Kasım 2026'da güncellendi), desteklenen sistemler arasında Windows 11'i ilk sırada sayıyor; yani yazdırma ve tarama Canon'un kendi sürücüsüyle kapsanıyor.`,
    },
    source: { label, url },
    reported: '2026-11',
  };
}

const MF217_W11 = { label: 'Canon Asia: [Windows 64bit] imageCLASS MF217w/MF216n/MF212w MFDrivers', url: 'https://asia.canon/en/support/0100624201' };
const MF215_W11 = { label: 'Canon Asia: [Windows 64bit] imageCLASS MF215/MF211 MFDrivers', url: 'https://asia.canon/en/support/0100624202' };

// ---------------------------------------------------------------- HP, Windows 11 for Linux-only pages

const scanjet4370W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: "Asked in the HP Community whether the ScanJet 4370 works on Windows 11, a volunteer answered that it is not compatible and that its drivers stop at Windows 8.1; only third-party scanning software was suggested, and nobody reported a working setup.",
    de: 'Auf die Frage in der HP Community, ob der ScanJet 4370 unter Windows 11 funktioniert, antwortete ein Helfer, er sei nicht kompatibel und seine Treiber reichten nur bis Windows 8.1; vorgeschlagen wurde nur Scansoftware von Drittanbietern, eine funktionierende Einrichtung meldete niemand.',
    fr: "À la question posée dans la communauté HP de savoir si le ScanJet 4370 fonctionne sous Windows 11, un bénévole a répondu qu'il n'est pas compatible et que ses pilotes s'arrêtent à Windows 8.1 ; seul un logiciel de numérisation tiers a été suggéré, et personne n'a signalé de configuration fonctionnelle.",
    es: 'Ante la pregunta en la comunidad de HP de si el ScanJet 4370 funciona en Windows 11, un voluntario respondió que no es compatible y que sus controladores llegan solo hasta Windows 8.1; solo se sugirió software de escaneo de terceros y nadie informó de una configuración que funcionara.',
    it: "Alla domanda nella community HP se lo ScanJet 4370 funzioni su Windows 11, un volontario ha risposto che non è compatibile e che i suoi driver arrivano solo a Windows 8.1; è stato suggerito solo un software di scansione di terze parti e nessuno ha segnalato una configurazione funzionante.",
    ja: 'HP コミュニティで ScanJet 4370 が Windows 11 で使えるかと質問され、ボランティアが互換性はなくドライバーは Windows 8.1 までだと回答しています。提案されたのはサードパーティ製スキャンソフトだけで、動作した報告はありません。',
    nl: 'Op de vraag in de HP Community of de ScanJet 4370 werkt op Windows 11, antwoordde een vrijwilliger dat hij niet compatibel is en dat de drivers ophouden bij Windows 8.1; alleen scansoftware van derden werd voorgesteld en niemand meldde een werkende opstelling.',
    pt: 'Diante da pergunta na comunidade HP se o ScanJet 4370 funciona no Windows 11, um voluntário respondeu que ele não é compatível e que seus drivers vão só até o Windows 8.1; apenas um software de digitalização de terceiros foi sugerido, e ninguém relatou uma configuração que funcionasse.',
    tr: "HP Community'de ScanJet 4370'in Windows 11'de çalışıp çalışmadığı sorulduğunda bir gönüllü, uyumlu olmadığını ve sürücülerinin Windows 8.1'de bittiğini yanıtladı; yalnızca üçüncü taraf bir tarama yazılımı önerildi ve çalışan bir kurulum bildiren olmadı.",
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Scanning-Faxing-Copying/Please-let-me-know-if-HP-Scanjet-4370-can-work-with-Windows/td-p/8995172' },
  reported: '2024-02',
};

const scanjetG3010W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: 'A ScanJet G3010 owner on Windows 11 could not find any driver, and the only reply in the HP Community thread said the scanner is too old to be supported on Windows 11; no working setup was reported.',
    de: 'Ein Besitzer eines ScanJet G3010 fand unter Windows 11 keinen Treiber, und die einzige Antwort im Thread der HP Community lautete, der Scanner sei zu alt, um unter Windows 11 unterstützt zu werden; eine funktionierende Einrichtung wurde nicht gemeldet.',
    fr: "Un propriétaire de ScanJet G3010 sous Windows 11 n'a trouvé aucun pilote, et la seule réponse du fil de la communauté HP indique que le scanner est trop ancien pour être pris en charge sous Windows 11 ; aucune configuration fonctionnelle n'a été signalée.",
    es: 'Un propietario de un ScanJet G3010 con Windows 11 no encontró ningún controlador, y la única respuesta del hilo de la comunidad de HP dice que el escáner es demasiado antiguo para tener soporte en Windows 11; nadie informó de una configuración que funcionara.',
    it: "Un possessore di ScanJet G3010 con Windows 11 non ha trovato alcun driver, e l'unica risposta nella discussione della community HP dice che lo scanner è troppo vecchio per essere supportato su Windows 11; non è stata segnalata alcuna configurazione funzionante.",
    ja: 'Windows 11 で ScanJet G3010 を使おうとした人がドライバーを見つけられず、HP コミュニティのスレッドへの唯一の返信は、古すぎて Windows 11 ではサポートされないというものでした。動作した報告はありません。',
    nl: 'Een eigenaar van een ScanJet G3010 met Windows 11 vond geen enkele driver, en het enige antwoord in de thread van de HP Community zei dat de scanner te oud is om op Windows 11 ondersteund te worden; er werd geen werkende opstelling gemeld.',
    pt: 'Um dono de ScanJet G3010 com Windows 11 não encontrou nenhum driver, e a única resposta no tópico da comunidade HP disse que o scanner é antigo demais para ter suporte no Windows 11; ninguém relatou uma configuração que funcionasse.',
    tr: "Windows 11 kullanan bir ScanJet G3010 sahibi hiçbir sürücü bulamadı; HP Community başlığındaki tek yanıt, tarayıcının Windows 11'de desteklenmek için fazla eski olduğunu söyledi ve çalışan bir kurulum bildirilmedi.",
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/need-windows-11-driver-for-my-hp-scanner/td-p/8722494' },
  reported: '2023-07',
};

const laserjet1320W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: "An HP support agent says the LaserJet 1320 is not officially listed as Windows 11 compatible but can be used over USB with HP's Universal Print Driver PCL 5 installed by hand on the printer's existing port; the reply is marked as the accepted solution.",
    de: 'Ein HP-Support-Mitarbeiter schreibt, der LaserJet 1320 stehe offiziell nicht als Windows-11-kompatibel auf der Liste, lasse sich per USB aber mit HPs Universal Print Driver PCL 5 nutzen, der von Hand am vorhandenen Druckeranschluss eingerichtet wird; die Antwort ist als akzeptierte Lösung markiert.',
    fr: "Un agent du support HP indique que la LaserJet 1320 n'est pas officiellement répertoriée comme compatible Windows 11, mais qu'elle peut être utilisée en USB avec le pilote universel HP PCL 5 installé manuellement sur le port existant de l'imprimante ; la réponse est marquée comme solution acceptée.",
    es: 'Un agente de soporte de HP dice que la LaserJet 1320 no figura oficialmente como compatible con Windows 11, pero que puede usarse por USB con el controlador universal de HP PCL 5 instalado a mano en el puerto existente de la impresora; la respuesta está marcada como solución aceptada.',
    it: "Un addetto al supporto HP afferma che la LaserJet 1320 non è ufficialmente indicata come compatibile con Windows 11, ma che si può usare via USB con il driver universale HP PCL 5 installato a mano sulla porta esistente della stampante; la risposta è segnata come soluzione accettata.",
    ja: 'HP のサポート担当者は、LaserJet 1320 は公式には Windows 11 対応として載っていないものの、HP ユニバーサルプリントドライバー PCL 5 をプリンターの既存ポートに手動で設定すれば USB で使えると回答しており、この回答は解決策として承認されています。',
    nl: 'Een HP-supportmedewerker schrijft dat de LaserJet 1320 officieel niet als Windows 11-compatibel vermeld staat, maar via USB bruikbaar is met HP\'s Universal Print Driver PCL 5, handmatig ingesteld op de bestaande printerpoort; het antwoord is gemarkeerd als geaccepteerde oplossing.',
    pt: 'Um atendente do suporte da HP diz que a LaserJet 1320 não consta oficialmente como compatível com o Windows 11, mas pode ser usada por USB com o driver universal HP PCL 5 instalado manualmente na porta já existente da impressora; a resposta está marcada como solução aceita.',
    tr: "Bir HP destek görevlisi, LaserJet 1320'nin resmi olarak Windows 11 uyumlu listesinde olmadığını ama HP Universal Print Driver PCL 5 yazıcının mevcut bağlantı noktasına elle kurulursa USB ile kullanılabildiğini söylüyor; yanıt kabul edilen çözüm olarak işaretlenmiş.",
  },
  steps: {
    en: ["Download HP's Universal Print Driver (UPD) PCL 5 for Windows (64-bit) from HP's support site.", 'Run the installer and choose Traditional Mode.', 'Open Add a printer › "Add a local printer or network printer with manual settings" and pick the existing port DOT4_001 (or USB001 if that is missing).', 'Choose "HP Universal Printing PCL 5" as the driver, name the printer "HP LaserJet 1320 series" and print a test page.'],
    de: ['Lade HPs Universal Print Driver (UPD) PCL 5 für Windows (64-Bit) von HPs Support-Website herunter.', 'Starte das Installationsprogramm und wähle den traditionellen Modus.', 'Öffne „Drucker hinzufügen“ › „Lokalen Drucker oder Netzwerkdrucker mit manuellen Einstellungen hinzufügen“ und wähle den vorhandenen Anschluss DOT4_001 (oder USB001, falls dieser fehlt).', 'Wähle „HP Universal Printing PCL 5“ als Treiber, nenne den Drucker „HP LaserJet 1320 series“ und drucke eine Testseite.'],
    fr: ["Téléchargez le pilote universel HP (UPD) PCL 5 pour Windows (64 bits) sur le site d'assistance de HP.", "Lancez l'installation et choisissez le mode traditionnel.", 'Ouvrez Ajouter une imprimante › « Ajouter une imprimante locale ou réseau avec des paramètres manuels » et choisissez le port existant DOT4_001 (ou USB001 s\'il est absent).', 'Choisissez « HP Universal Printing PCL 5 » comme pilote, nommez l\'imprimante « HP LaserJet 1320 series » et imprimez une page de test.'],
    es: ['Descarga el controlador universal de HP (UPD) PCL 5 para Windows (64 bits) desde la web de soporte de HP.', 'Ejecuta el instalador y elige el modo tradicional.', 'Abre Agregar una impresora › «Agregar una impresora local o de red con configuración manual» y elige el puerto existente DOT4_001 (o USB001 si no aparece).', 'Elige «HP Universal Printing PCL 5» como controlador, llama a la impresora «HP LaserJet 1320 series» e imprime una página de prueba.'],
    it: ['Scarica il driver universale HP (UPD) PCL 5 per Windows (64 bit) dal sito di supporto HP.', "Avvia l'installazione e scegli la modalità tradizionale.", 'Apri Aggiungi stampante › "Aggiungi una stampante locale o di rete con impostazioni manuali" e scegli la porta esistente DOT4_001 (o USB001 se manca).', 'Scegli "HP Universal Printing PCL 5" come driver, chiama la stampante "HP LaserJet 1320 series" e stampa una pagina di prova.'],
    ja: ['HP のサポートサイトから Windows（64 ビット）用 HP ユニバーサルプリントドライバー（UPD）PCL 5 をダウンロードします。', 'インストーラーを実行し、従来モードを選びます。', 'プリンターの追加 ›「ローカルプリンターまたはネットワークプリンターを手動設定で追加する」を開き、既存のポート DOT4_001（ない場合は USB001）を選びます。', 'ドライバーに「HP Universal Printing PCL 5」を選び、プリンター名を「HP LaserJet 1320 series」にしてテストページを印刷します。'],
    nl: ['Download HP\'s Universal Print Driver (UPD) PCL 5 voor Windows (64-bit) van HP\'s supportsite.', 'Start het installatieprogramma en kies de traditionele modus.', 'Open Printer toevoegen › "Een lokale printer of netwerkprinter met handmatige instellingen toevoegen" en kies de bestaande poort DOT4_001 (of USB001 als die ontbreekt).', 'Kies "HP Universal Printing PCL 5" als driver, noem de printer "HP LaserJet 1320 series" en druk een testpagina af.'],
    pt: ['Baixe o driver universal da HP (UPD) PCL 5 para Windows (64 bits) no site de suporte da HP.', 'Execute o instalador e escolha o modo tradicional.', 'Abra Adicionar uma impressora › "Adicionar uma impressora local ou de rede com configurações manuais" e escolha a porta existente DOT4_001 (ou USB001 se ela não aparecer).', 'Escolha "HP Universal Printing PCL 5" como driver, dê à impressora o nome "HP LaserJet 1320 series" e imprima uma página de teste.'],
    tr: ["HP'nin destek sitesinden Windows (64 bit) için HP Universal Print Driver (UPD) PCL 5'i indir.", 'Kurulumu çalıştır ve Geleneksel Mod\'u seç.', 'Yazıcı ekle › "Yerel yazıcı veya ağ yazıcısını el ile ayarlarla ekle" yolunu aç ve mevcut DOT4_001 bağlantı noktasını seç (yoksa USB001).', 'Sürücü olarak "HP Universal Printing PCL 5"i seç, yazıcıya "HP LaserJet 1320 series" adını ver ve bir test sayfası yazdır.'],
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/is-there-a-universal-print-driver-for-w11-lj1320/m-p/9455960' },
};

const deskjetF2480W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: "An HP Community member who could not get the DeskJet F2480 installed on Windows 11 was pointed to HP's DeskJet F2400 series driver software, which is marked as the accepted solution; the owner then said the problem was resolved, without saying whether scanning was tested.",
    de: 'Ein Mitglied der HP Community, das den DeskJet F2480 unter Windows 11 nicht installiert bekam, wurde auf HPs Treibersoftware für die DeskJet-F2400-Serie verwiesen, was als akzeptierte Lösung markiert ist; danach meldete der Besitzer, das Problem sei gelöst, ohne zu sagen, ob auch das Scannen getestet wurde.',
    fr: "Un membre de la communauté HP qui n'arrivait pas à installer la DeskJet F2480 sous Windows 11 a été orienté vers le logiciel de pilote HP de la série DeskJet F2400, marqué comme solution acceptée ; le propriétaire a ensuite indiqué que le problème était résolu, sans préciser si la numérisation avait été testée.",
    es: 'A un miembro de la comunidad de HP que no lograba instalar la DeskJet F2480 en Windows 11 se le indicó el software de controladores de HP para la serie DeskJet F2400, marcado como solución aceptada; después el propietario dijo que el problema estaba resuelto, sin aclarar si probó el escaneo.',
    it: "A un membro della community HP che non riusciva a installare la DeskJet F2480 su Windows 11 è stato indicato il software driver HP per la serie DeskJet F2400, segnato come soluzione accettata; il proprietario ha poi scritto che il problema era risolto, senza dire se abbia provato anche la scansione.",
    ja: 'Windows 11 に DeskJet F2480 をインストールできなかった HP コミュニティのメンバーに、HP の DeskJet F2400 シリーズ用ドライバーソフトウェアが案内され、これが解決策として承認されています。その後、持ち主は問題が解決したと書いていますが、スキャンを試したかは不明です。',
    nl: 'Een lid van de HP Community dat de DeskJet F2480 niet op Windows 11 geïnstalleerd kreeg, werd gewezen op HP\'s driversoftware voor de DeskJet F2400-serie, gemarkeerd als geaccepteerde oplossing; daarna meldde de eigenaar dat het probleem was opgelost, zonder te zeggen of scannen getest was.',
    pt: 'Um membro da comunidade HP que não conseguia instalar a DeskJet F2480 no Windows 11 foi orientado a usar o software de driver da HP para a série DeskJet F2400, marcado como solução aceita; depois o dono disse que o problema foi resolvido, sem dizer se testou a digitalização.',
    tr: "DeskJet F2480'i Windows 11'e kuramayan bir HP Community üyesine HP'nin DeskJet F2400 serisi sürücü yazılımı önerildi ve bu kabul edilen çözüm olarak işaretlendi; ardından cihaz sahibi sorunun çözüldüğünü yazdı, ancak taramayı deneyip denemediğini belirtmedi.",
  },
  steps: {
    en: ["On HP's support site, open the software and drivers page for the HP DeskJet F2400 All-in-One series.", 'Download the driver software offered there for Windows.', 'Run the installer and connect the printer by USB when asked.', 'Print a test page.'],
    de: ['Öffne auf HPs Support-Website die Seite „Software und Treiber“ für die HP-DeskJet-F2400-All-in-One-Serie.', 'Lade die dort angebotene Treibersoftware für Windows herunter.', 'Führe das Installationsprogramm aus und schließe den Drucker per USB an, wenn du dazu aufgefordert wirst.', 'Drucke eine Testseite.'],
    fr: ["Sur le site d'assistance de HP, ouvrez la page logiciels et pilotes de la série HP DeskJet F2400 All-in-One.", 'Téléchargez le logiciel de pilote proposé pour Windows.', "Lancez l'installation et branchez l'imprimante en USB quand on vous le demande.", 'Imprimez une page de test.'],
    es: ['En la web de soporte de HP, abre la página de software y controladores de la serie HP DeskJet F2400 All-in-One.', 'Descarga el software de controladores para Windows que se ofrece allí.', 'Ejecuta el instalador y conecta la impresora por USB cuando lo pida.', 'Imprime una página de prueba.'],
    it: ['Sul sito di supporto HP apri la pagina software e driver della serie HP DeskJet F2400 All-in-One.', 'Scarica il software driver per Windows offerto lì.', "Avvia l'installazione e collega la stampante via USB quando richiesto.", 'Stampa una pagina di prova.'],
    ja: ['HP のサポートサイトで HP DeskJet F2400 All-in-One シリーズのソフトウェアとドライバーのページを開きます。', 'そこで提供されている Windows 用ドライバーソフトウェアをダウンロードします。', 'インストーラーを実行し、指示されたらプリンターを USB で接続します。', 'テストページを印刷します。'],
    nl: ['Open op HP\'s supportsite de pagina met software en drivers voor de HP DeskJet F2400 All-in-One-serie.', 'Download de driversoftware voor Windows die daar wordt aangeboden.', 'Voer het installatieprogramma uit en sluit de printer via USB aan als daarom wordt gevraagd.', 'Druk een testpagina af.'],
    pt: ['No site de suporte da HP, abra a página de software e drivers da série HP DeskJet F2400 All-in-One.', 'Baixe o software de driver para Windows oferecido ali.', 'Execute o instalador e conecte a impressora por USB quando for pedido.', 'Imprima uma página de teste.'],
    tr: ["HP'nin destek sitesinde HP DeskJet F2400 All-in-One serisinin yazılım ve sürücüler sayfasını aç.", 'Orada sunulan Windows sürücü yazılımını indir.', 'Kurulumu çalıştır ve istendiğinde yazıcıyı USB ile bağla.', 'Bir test sayfası yazdır.'],
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Deskjet-F2480-printer-scanner-not-working-driver/m-p/8275609' },
  reported: '2022-01',
};

// ---------------------------------------------------------------- Behringer U-Phoria, Linux (kernel USB audio quirks)

const KERNEL_USB_QUIRKS = { label: 'Linux kernel source: sound/usb/quirks.c (USB audio device quirks)', url: 'https://github.com/torvalds/linux/blob/master/sound/usb/quirks.c' };

function behringerUmcLinux(model: string): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `The Linux kernel's standard USB audio driver (snd-usb-audio) has its own entry for the ${model} that applies device-specific playback and sync fixes, so the interface is handled by the built-in driver with no extra software to install.`,
      de: `Der Standard-USB-Audiotreiber des Linux-Kernels (snd-usb-audio) hat einen eigenen Eintrag für das ${model}, der gerätespezifische Korrekturen für Wiedergabe und Synchronisation anwendet; das Interface läuft also mit dem eingebauten Treiber, ohne zusätzliche Software.`,
      fr: `Le pilote audio USB standard du noyau Linux (snd-usb-audio) possède une entrée dédiée à l'${model} qui applique des correctifs de lecture et de synchronisation propres à l'appareil : l'interface est donc gérée par le pilote intégré, sans logiciel supplémentaire.`,
      es: `El controlador de audio USB estándar del kernel de Linux (snd-usb-audio) tiene una entrada propia para la ${model} que aplica correcciones de reproducción y sincronización específicas del dispositivo, así que la interfaz funciona con el controlador integrado sin instalar nada más.`,
      it: `Il driver audio USB standard del kernel Linux (snd-usb-audio) ha una voce dedicata alla ${model} che applica correzioni di riproduzione e sincronizzazione specifiche del dispositivo, quindi l'interfaccia è gestita dal driver integrato senza software aggiuntivo.`,
      ja: `Linux カーネル標準の USB オーディオドライバー（snd-usb-audio）には ${model} 専用の項目があり、再生と同期に関する機種固有の修正が適用されます。追加ソフトなしで内蔵ドライバーにより動作します。`,
      nl: `De standaard USB-audiodriver van de Linux-kernel (snd-usb-audio) heeft een eigen vermelding voor de ${model} die apparaatspecifieke correcties voor afspelen en synchronisatie toepast, dus de interface werkt met de ingebouwde driver zonder extra software.`,
      pt: `O driver de áudio USB padrão do kernel Linux (snd-usb-audio) tem uma entrada própria para a ${model} que aplica correções de reprodução e sincronização específicas do aparelho, então a interface funciona com o driver integrado sem instalar mais nada.`,
      tr: `Linux çekirdeğinin standart USB ses sürücüsü (snd-usb-audio), ${model} için cihaza özel çalma ve senkronizasyon düzeltmeleri uygulayan ayrı bir kayda sahip; yani arayüz ek yazılım kurmadan yerleşik sürücüyle çalışıyor.`,
    },
    source: KERNEL_USB_QUIRKS,
  };
}

// ---------------------------------------------------------------- exports

export const run20270101a: Device[] = [
  {
    slug: 'canon-imageclass-mf217w', type: 'printers', brand: 'Canon', model: 'imageCLASS MF217w', kind: LASER_AIO,
    reports: [
      canonMfW11('imageCLASS MF217w', MF217_W11.label, MF217_W11.url),
      canonMfMac('imageCLASS MF217w'),
      canonMfLinux('imageCLASS MF217w'),
    ],
  },
  {
    slug: 'canon-imageclass-mf216n', type: 'printers', brand: 'Canon', model: 'imageCLASS MF216n', kind: LASER_AIO,
    reports: [
      canonMfW11('imageCLASS MF216n', MF217_W11.label, MF217_W11.url),
      canonMfMac('imageCLASS MF216n'),
      canonMfLinux('imageCLASS MF216n'),
    ],
  },
  {
    slug: 'canon-imageclass-mf215', type: 'printers', brand: 'Canon', model: 'imageCLASS MF215', kind: LASER_AIO,
    reports: [
      canonMfW11('imageCLASS MF215', MF215_W11.label, MF215_W11.url),
      canonMfMac('imageCLASS MF215'),
      canonMfLinux('imageCLASS MF215'),
    ],
  },
];

export const run20270101aExtra: Record<string, Report[]> = {
  'hp-scanjet-4370': [scanjet4370W11],
  'hp-scanjet-g3010': [scanjetG3010W11],
  'hp-laserjet-1320': [laserjet1320W11],
  'hp-deskjet-f2480': [deskjetF2480W11],
  'canon-imageclass-mf3010': [canonMfLinux('imageCLASS MF3010')],
  'canon-imageclass-mf4450': [canonMfLinux('imageCLASS MF4450')],
  'canon-imageclass-mf232w': [canonMfLinux('imageCLASS MF232w')],
  'canon-imageclass-mf244dw': [canonMfLinux('imageCLASS MF244dw')],
  'canon-imageclass-mf241d': [canonMfLinux('imageCLASS MF241d')],
  'canon-imageclass-mf212w': [canonMfLinux('imageCLASS MF212w')],
  'canon-imageclass-mf249dw': [canonMfLinux('imageCLASS MF249dw')],
  'canon-imageclass-mf229dw': [canonMfLinux('imageCLASS MF229dw')],
  'behringer-umc202hd': [behringerUmcLinux('U-Phoria UMC202HD')],
  'behringer-umc204hd': [behringerUmcLinux('U-Phoria UMC204HD')],
  'behringer-umc404hd': [behringerUmcLinux('U-Phoria UMC404HD')],
};
