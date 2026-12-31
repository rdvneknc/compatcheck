// Run 2026-12-31b (depth run): three new Canon imageCLASS lasers (LBP6230dn, LBP151dw, LBP113w), each with Windows 11,
// macOS and Linux taken from Canon Asia's own driver pages (Windows UFRII LT drivers listing Windows 11, the Mac UFRII LT
// driver 1.5.16 for macOS 11.7.11–27.2.1, and the UFRII LT Printer Driver for Linux V5.10).
// Extra reports for existing pages: Windows 11 for HP DeskJet 1510 and macOS for HP DeskJet 3050 J610 (HP Community),
// macOS for Canon PIXMA MX452 (Canon USA: AirPrint) and SELPHY CP1300 (Canon manual: printing from a Mac via Wi-Fi),
// Linux for Canon imageCLASS LBP6030w (Canon UFRII LT Linux driver), Logitech C270 (Ubuntu wiki) and six Focusrite
// interfaces named in the Linux kernel's scarlett2 driver.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { LASER } from './devices-2026-12-15a';
import { scarlettLinux } from './devices-2026-12-30c';

// ---------------------------------------------------------------- Canon imageCLASS, shared (macOS + Linux)

const CANON_MAC_UFRII = { label: 'Canon Asia: [Mac] UFRII LT Printer Driver Ver.1.5.16', url: 'https://asia.canon/en/support/0101320601' };
const CANON_LINUX_UFRII = { label: 'Canon Asia: UFRII LT Printer Driver for Linux V5.10', url: 'https://asia.canon/en/support/0100595001/12' };

function canonUfrMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Canon's UFRII LT printer driver 1.5.16 for Mac lists the ${model} among its supported models and covers macOS 11.7.11 through macOS 27.2.1, so current Macs are supported with Canon's own driver.`,
      de: `Canons UFRII-LT-Druckertreiber 1.5.16 für Mac führt den ${model} unter den unterstützten Modellen und deckt macOS 11.7.11 bis macOS 27.2.1 ab; aktuelle Macs werden also mit Canons eigenem Treiber unterstützt.`,
      fr: `Le pilote d'impression UFRII LT 1.5.16 de Canon pour Mac cite l'${model} parmi les modèles pris en charge et couvre macOS 11.7.11 à macOS 27.2.1 : les Mac actuels sont donc pris en charge avec le pilote de Canon.`,
      es: `El controlador de impresión UFRII LT 1.5.16 de Canon para Mac incluye la ${model} entre los modelos compatibles y cubre de macOS 11.7.11 a macOS 27.2.1, así que los Mac actuales tienen soporte con el controlador de Canon.`,
      it: `Il driver di stampa UFRII LT 1.5.16 di Canon per Mac elenca la ${model} tra i modelli supportati e copre da macOS 11.7.11 a macOS 27.2.1, quindi i Mac attuali sono supportati con il driver Canon.`,
      ja: `キヤノンの Mac 用 UFRII LT プリンタードライバー 1.5.16 は対応機種に ${model} を挙げ、macOS 11.7.11 から macOS 27.2.1 までに対応しているため、現行の Mac でもキヤノン純正ドライバーで使えます。`,
      nl: `Canons UFRII LT-printerdriver 1.5.16 voor Mac noemt de ${model} bij de ondersteunde modellen en dekt macOS 11.7.11 tot en met macOS 27.2.1, dus huidige Macs worden met Canons eigen driver ondersteund.`,
      pt: `O driver de impressão UFRII LT 1.5.16 da Canon para Mac inclui a ${model} entre os modelos suportados e cobre do macOS 11.7.11 ao macOS 27.2.1, então os Macs atuais têm suporte com o driver da própria Canon.`,
      tr: `Canon'un Mac için UFRII LT yazıcı sürücüsü 1.5.16, ${model} modelini desteklenen modeller arasında sayıyor ve macOS 11.7.11'den macOS 27.2.1'e kadar olan sürümleri kapsıyor; yani güncel Mac'ler Canon'un kendi sürücüsüyle destekleniyor.`,
    },
    source: CANON_MAC_UFRII,
    reported: '2026-11',
  };
}

function canonUfrLinux(model: string): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `Canon offers its own UFRII LT printer driver for Linux (V5.10, updated August 2026) with the ${model} in its list of supported models, in packages for 32-bit, 64-bit and ARM Linux.`,
      de: `Canon bietet einen eigenen UFRII-LT-Druckertreiber für Linux an (V5.10, aktualisiert im August 2026), der den ${model} unter den unterstützten Modellen führt, als Pakete für 32-Bit-, 64-Bit- und ARM-Linux.`,
      fr: `Canon propose son propre pilote d'impression UFRII LT pour Linux (V5.10, mis à jour en août 2026), qui cite l'${model} parmi les modèles pris en charge, en paquets pour Linux 32 bits, 64 bits et ARM.`,
      es: `Canon ofrece su propio controlador de impresión UFRII LT para Linux (V5.10, actualizado en agosto de 2026) con la ${model} en la lista de modelos compatibles, en paquetes para Linux de 32 bits, 64 bits y ARM.`,
      it: `Canon offre un proprio driver di stampa UFRII LT per Linux (V5.10, aggiornato ad agosto 2026) che elenca la ${model} tra i modelli supportati, in pacchetti per Linux a 32 bit, 64 bit e ARM.`,
      ja: `キヤノンは独自の Linux 用 UFRII LT プリンタードライバー（V5.10、2026 年 8 月更新）を提供しており、対応機種に ${model} が含まれています。32 ビット・64 ビット・ARM の Linux 向けパッケージがあります。`,
      nl: `Canon biedt een eigen UFRII LT-printerdriver voor Linux (V5.10, bijgewerkt in augustus 2026) met de ${model} in de lijst met ondersteunde modellen, als pakketten voor 32-bit, 64-bit en ARM-Linux.`,
      pt: `A Canon oferece seu próprio driver de impressão UFRII LT para Linux (V5.10, atualizado em agosto de 2026) com a ${model} na lista de modelos suportados, em pacotes para Linux de 32 bits, 64 bits e ARM.`,
      tr: `Canon, ${model} modelini desteklenen modeller listesinde sayan kendi Linux UFRII LT yazıcı sürücüsünü (V5.10, Ağustos 2026'da güncellendi) 32 bit, 64 bit ve ARM Linux paketleri olarak sunuyor.`,
    },
    source: CANON_LINUX_UFRII,
    reported: '2026-08',
  };
}

function canonUfrW11(model: string, version: string, label: string, url: string, reported: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Canon's Windows 64-bit UFRII LT printer driver ${version} for the ${model} names Windows 11 among its supported systems, so the printer installs on Windows 11 with Canon's own driver.`,
      de: `Canons 64-Bit-UFRII-LT-Druckertreiber ${version} für Windows für den ${model} nennt Windows 11 unter den unterstützten Systemen; der Drucker lässt sich unter Windows 11 also mit Canons eigenem Treiber einrichten.`,
      fr: `Le pilote d'impression UFRII LT ${version} pour Windows 64 bits de Canon destiné à l'${model} cite Windows 11 parmi les systèmes pris en charge : l'imprimante s'installe donc sous Windows 11 avec le pilote de Canon.`,
      es: `El controlador de impresión UFRII LT ${version} de Canon para Windows de 64 bits de la ${model} incluye Windows 11 entre los sistemas compatibles, así que la impresora se instala en Windows 11 con el controlador de Canon.`,
      it: `Il driver di stampa UFRII LT ${version} di Canon per Windows a 64 bit della ${model} elenca Windows 11 tra i sistemi supportati, quindi la stampante si installa su Windows 11 con il driver Canon.`,
      ja: `キヤノンの ${model} 用 Windows 64 ビット版 UFRII LT プリンタードライバー ${version} は対応 OS に Windows 11 を挙げており、Windows 11 でもキヤノン純正ドライバーでインストールできます。`,
      nl: `Canons 64-bits UFRII LT-printerdriver ${version} voor Windows voor de ${model} noemt Windows 11 bij de ondersteunde systemen, dus de printer is op Windows 11 te installeren met Canons eigen driver.`,
      pt: `O driver de impressão UFRII LT ${version} da Canon para Windows 64 bits da ${model} inclui o Windows 11 entre os sistemas suportados, então a impressora pode ser instalada no Windows 11 com o driver da própria Canon.`,
      tr: `Canon'un ${model} için Windows 64 bit UFRII LT yazıcı sürücüsü ${version}, desteklenen sistemler arasında Windows 11'i sayıyor; yani yazıcı Windows 11'de Canon'un kendi sürücüsüyle kurulabiliyor.`,
    },
    source: { label, url },
    reported,
  };
}

// ---------------------------------------------------------------- HP DeskJet 1510, Windows 11

const deskjet1510W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: "In an HP Community thread, an expert confirms the DeskJet 1510 is missing from HP's Windows 11 compatibility list and that HP no longer offers its full driver package; Windows' built-in driver was suggested for basic printing, but nobody reported that it worked.",
    de: 'In einem Thread der HP Community bestätigt ein Experte, dass der DeskJet 1510 nicht auf HPs Windows-11-Kompatibilitätsliste steht und HP sein vollständiges Treiberpaket nicht mehr anbietet; für einfaches Drucken wurde der in Windows integrierte Treiber vorgeschlagen, ob das klappt, hat aber niemand bestätigt.',
    fr: "Dans un fil de la communauté HP, un expert confirme que la DeskJet 1510 ne figure pas dans la liste de compatibilité Windows 11 de HP et que HP ne propose plus son pack de pilotes complet ; le pilote intégré de Windows a été suggéré pour une impression de base, mais personne n'a confirmé que cela fonctionnait.",
    es: 'En un hilo de la comunidad de HP, un experto confirma que la DeskJet 1510 no está en la lista de compatibilidad con Windows 11 de HP y que HP ya no ofrece su paquete completo de controladores; se sugirió el controlador integrado de Windows para impresión básica, pero nadie confirmó que funcionara.',
    it: "In una discussione della community HP un esperto conferma che la DeskJet 1510 non è nell'elenco di compatibilità con Windows 11 di HP e che HP non offre più il pacchetto driver completo; per la stampa di base è stato suggerito il driver integrato di Windows, ma nessuno ha confermato che funzioni.",
    ja: 'HP コミュニティのスレッドで、エキスパートが DeskJet 1510 は HP の Windows 11 互換リストに載っておらず、フル機能のドライバーパッケージも提供終了していると確認しています。基本的な印刷用に Windows 標準ドライバーが提案されましたが、動作の報告はありません。',
    nl: 'In een thread van de HP Community bevestigt een expert dat de DeskJet 1510 niet op HP\'s Windows 11-compatibiliteitslijst staat en dat HP het volledige driverpakket niet meer aanbiedt; de ingebouwde Windows-driver werd voorgesteld voor eenvoudig afdrukken, maar niemand bevestigde dat dat werkte.',
    pt: 'Em um tópico da comunidade HP, um especialista confirma que a DeskJet 1510 não está na lista de compatibilidade com o Windows 11 da HP e que a HP não oferece mais o pacote completo de drivers; o driver integrado do Windows foi sugerido para impressão básica, mas ninguém confirmou que funcionou.',
    tr: "Bir HP Community başlığında bir uzman, DeskJet 1510'un HP'nin Windows 11 uyumluluk listesinde olmadığını ve HP'nin tam sürücü paketini artık sunmadığını doğruluyor; temel yazdırma için Windows'un yerleşik sürücüsü önerildi ama çalıştığını bildiren olmadı.",
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Is-printer-truly-not-compatible/m-p/9136657' },
  reported: '2024-07',
};

// ---------------------------------------------------------------- HP DeskJet 3050 J610, macOS

const deskjet3050Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Asked whether the DeskJet 3050 J610 works with an M3 MacBook on macOS Sonoma, an HP administrator replied that the printer is compatible with recent macOS versions once HP's current Mac driver is installed (from HP's site or HP Easy Start); the person who asked did not report back.",
    de: 'Auf die Frage, ob der DeskJet 3050 J610 mit einem M3-MacBook unter macOS Sonoma funktioniert, antwortete ein HP-Administrator, der Drucker sei mit aktuellen macOS-Versionen kompatibel, sobald HPs aktueller Mac-Treiber installiert ist (von HPs Website oder über HP Easy Start); der Fragesteller hat sich nicht mehr gemeldet.',
    fr: "À la question de savoir si la DeskJet 3050 J610 fonctionne avec un MacBook M3 sous macOS Sonoma, un administrateur HP a répondu que l'imprimante est compatible avec les versions récentes de macOS une fois le pilote Mac actuel de HP installé (depuis le site de HP ou HP Easy Start) ; l'auteur de la question n'a pas donné suite.",
    es: 'Ante la pregunta de si la DeskJet 3050 J610 funciona con un MacBook M3 en macOS Sonoma, un administrador de HP respondió que la impresora es compatible con versiones recientes de macOS una vez instalado el controlador actual de HP para Mac (desde la web de HP o HP Easy Start); quien preguntó no volvió a responder.',
    it: "Alla domanda se la DeskJet 3050 J610 funzioni con un MacBook M3 su macOS Sonoma, un amministratore HP ha risposto che la stampante è compatibile con le versioni recenti di macOS una volta installato il driver Mac attuale di HP (dal sito HP o con HP Easy Start); chi ha chiesto non ha dato riscontro.",
    ja: 'DeskJet 3050 J610 が macOS Sonoma の M3 MacBook で使えるかという質問に対し、HP の管理者は、HP の最新 Mac 用ドライバー（HP のサイトまたは HP Easy Start から）を入れれば最近の macOS と互換性があると回答しています。質問者からの結果報告はありません。',
    nl: 'Op de vraag of de DeskJet 3050 J610 werkt met een M3-MacBook onder macOS Sonoma antwoordde een HP-beheerder dat de printer compatibel is met recente macOS-versies zodra HP\'s actuele Mac-driver is geïnstalleerd (via HP\'s website of HP Easy Start); de vraagsteller liet niets meer horen.',
    pt: 'Diante da pergunta se a DeskJet 3050 J610 funciona com um MacBook M3 no macOS Sonoma, um administrador da HP respondeu que a impressora é compatível com versões recentes do macOS depois de instalar o driver atual da HP para Mac (pelo site da HP ou pelo HP Easy Start); quem perguntou não deu retorno.',
    tr: "DeskJet 3050 J610'un macOS Sonoma çalıştıran M3 MacBook ile çalışıp çalışmadığı sorusuna bir HP yöneticisi, HP'nin güncel Mac sürücüsü (HP'nin sitesinden veya HP Easy Start ile) kurulduğunda yazıcının yeni macOS sürümleriyle uyumlu olduğunu yanıtladı; soruyu soran kişi geri dönüş yapmadı.",
  },
  steps: {
    en: ['Connect the printer to the Mac by USB or Wi-Fi.', 'Install any pending macOS updates.', "Download HP's current macOS driver from HP's support site (or use HP Easy Start) and run the installer.", 'Print a test page.'],
    de: ['Verbinde den Drucker per USB oder WLAN mit dem Mac.', 'Installiere ausstehende macOS-Updates.', 'Lade HPs aktuellen macOS-Treiber von HPs Support-Website herunter (oder nutze HP Easy Start) und führe das Installationsprogramm aus.', 'Drucke eine Testseite.'],
    fr: ["Reliez l'imprimante au Mac en USB ou en Wi-Fi.", 'Installez les mises à jour macOS en attente.', "Téléchargez le pilote macOS actuel de HP sur le site d'assistance de HP (ou utilisez HP Easy Start) et lancez l'installation.", 'Imprimez une page de test.'],
    es: ['Conecta la impresora al Mac por USB o Wi-Fi.', 'Instala las actualizaciones de macOS pendientes.', 'Descarga el controlador actual de HP para macOS desde la web de soporte de HP (o usa HP Easy Start) y ejecuta el instalador.', 'Imprime una página de prueba.'],
    it: ['Collega la stampante al Mac via USB o Wi-Fi.', 'Installa gli aggiornamenti di macOS in sospeso.', "Scarica il driver macOS attuale di HP dal sito di supporto HP (o usa HP Easy Start) ed esegui l'installazione.", 'Stampa una pagina di prova.'],
    ja: ['プリンターを USB または Wi-Fi で Mac に接続します。', '保留中の macOS アップデートをインストールします。', 'HP のサポートサイトから最新の macOS 用ドライバーをダウンロードし（または HP Easy Start を使い）、インストーラーを実行します。', 'テストページを印刷します。'],
    nl: ['Verbind de printer via USB of wifi met de Mac.', 'Installeer openstaande macOS-updates.', 'Download HP\'s actuele macOS-driver van HP\'s supportsite (of gebruik HP Easy Start) en voer het installatieprogramma uit.', 'Druk een testpagina af.'],
    pt: ['Conecte a impressora ao Mac por USB ou Wi-Fi.', 'Instale as atualizações pendentes do macOS.', 'Baixe o driver atual da HP para macOS no site de suporte da HP (ou use o HP Easy Start) e execute o instalador.', 'Imprima uma página de teste.'],
    tr: ["Yazıcıyı Mac'e USB veya Wi-Fi ile bağla.", 'Bekleyen macOS güncellemelerini kur.', "HP'nin destek sitesinden güncel macOS sürücüsünü indir (veya HP Easy Start'ı kullan) ve kurulumu çalıştır.", 'Bir test sayfası yazdır.'],
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Trying-to-setup-HP-Deskjet-3050-J610-Series-with-macOS/td-p/8967240' },
  reported: '2024-01',
};

// ---------------------------------------------------------------- Canon PIXMA MX452, macOS (AirPrint)

const mx452Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Canon USA's page for the PIXMA MX452 lists Apple AirPrint, which lets a Mac on the same wireless network print without installing a driver; Canon has retired the model, so no new Mac drivers will come.",
    de: 'Canon USA führt auf der Seite des PIXMA MX452 Apple AirPrint auf, womit ein Mac im selben WLAN ohne Treiberinstallation drucken kann; Canon hat das Modell eingestellt, neue Mac-Treiber wird es also nicht mehr geben.',
    fr: "La page de Canon USA pour la PIXMA MX452 mentionne Apple AirPrint, qui permet à un Mac sur le même réseau sans fil d'imprimer sans installer de pilote ; Canon a retiré le modèle, il n'y aura donc plus de nouveaux pilotes Mac.",
    es: 'La página de Canon USA de la PIXMA MX452 indica Apple AirPrint, que permite imprimir desde un Mac en la misma red inalámbrica sin instalar controladores; Canon ha retirado el modelo, así que no habrá nuevos controladores para Mac.',
    it: 'La pagina di Canon USA della PIXMA MX452 indica Apple AirPrint, che permette a un Mac sulla stessa rete wireless di stampare senza installare driver; Canon ha ritirato il modello, quindi non arriveranno nuovi driver per Mac.',
    ja: 'Canon USA の PIXMA MX452 ページには Apple AirPrint 対応が記載されており、同じ無線ネットワーク上の Mac からドライバーを入れずに印刷できます。この機種はサポートが終了しているため、新しい Mac 用ドライバーは提供されません。',
    nl: 'Canon USA vermeldt op de pagina van de PIXMA MX452 Apple AirPrint, waarmee een Mac op hetzelfde draadloze netwerk zonder driver kan afdrukken; Canon heeft het model uit de handel genomen, dus nieuwe Mac-drivers komen er niet meer.',
    pt: 'A página da Canon USA para a PIXMA MX452 indica o Apple AirPrint, que permite imprimir de um Mac na mesma rede sem fio sem instalar driver; a Canon descontinuou o modelo, então não haverá novos drivers para Mac.',
    tr: "Canon USA'nın PIXMA MX452 sayfası Apple AirPrint'i listeliyor; böylece aynı kablosuz ağdaki bir Mac sürücü kurmadan yazdırabiliyor. Canon modeli emekliye ayırdığı için yeni Mac sürücüsü gelmeyecek.",
  },
  source: { label: 'Canon USA: PIXMA MX452 support', url: 'https://www.usa.canon.com/support/p/pixma-mx452' },
};

// ---------------------------------------------------------------- Canon SELPHY CP1300, macOS

const cp1300Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Canon's guide for the SELPHY CP1300 describes printing from a Mac over Wi-Fi with AirPrint: the printer is joined to the same access point, then picked in the print dialog (or added under Printers & Scanners); no separate driver download is mentioned.",
    de: 'Canons Anleitung für den SELPHY CP1300 beschreibt das Drucken vom Mac per WLAN mit AirPrint: Der Drucker wird mit demselben Access Point verbunden und dann im Druckdialog gewählt (oder unter „Drucker & Scanner“ hinzugefügt); ein separater Treiber-Download wird nicht erwähnt.',
    fr: "Le guide de Canon pour la SELPHY CP1300 décrit l'impression depuis un Mac en Wi-Fi avec AirPrint : l'imprimante rejoint le même point d'accès, puis on la choisit dans la fenêtre d'impression (ou on l'ajoute dans « Imprimantes et scanners ») ; aucun pilote à télécharger n'est mentionné.",
    es: 'La guía de Canon para la SELPHY CP1300 describe cómo imprimir desde un Mac por Wi-Fi con AirPrint: la impresora se conecta al mismo punto de acceso y luego se elige en el cuadro de impresión (o se añade en «Impresoras y escáneres»); no se menciona ninguna descarga de controlador aparte.',
    it: "La guida di Canon per la SELPHY CP1300 descrive la stampa da Mac via Wi-Fi con AirPrint: la stampante si collega allo stesso access point e poi si sceglie nella finestra di stampa (o si aggiunge in «Stampanti e scanner»); non si parla di driver da scaricare a parte.",
    ja: 'キヤノンの SELPHY CP1300 のガイドでは、AirPrint を使って Wi-Fi 経由で Mac から印刷する方法が説明されています。プリンターを同じアクセスポイントに接続し、印刷ダイアログで選ぶ（または「プリンタとスキャナ」で追加する）だけで、別途ドライバーをダウンロードする記載はありません。',
    nl: 'Canons handleiding voor de SELPHY CP1300 beschrijft afdrukken vanaf een Mac via wifi met AirPrint: de printer wordt met hetzelfde toegangspunt verbonden en daarna in het afdrukvenster gekozen (of toegevoegd bij "Printers en scanners"); een aparte driverdownload wordt niet genoemd.',
    pt: 'O guia da Canon para a SELPHY CP1300 descreve a impressão a partir de um Mac por Wi-Fi com AirPrint: a impressora é ligada ao mesmo ponto de acesso e depois escolhida na janela de impressão (ou adicionada em "Impressoras e Scanners"); não é mencionado nenhum download de driver à parte.',
    tr: "Canon'un SELPHY CP1300 kılavuzu, AirPrint ile Wi-Fi üzerinden Mac'ten yazdırmayı anlatıyor: yazıcı aynı erişim noktasına bağlanıyor, sonra yazdırma penceresinde seçiliyor (veya Yazıcılar ve Tarayıcılar'dan ekleniyor); ayrıca sürücü indirmekten söz edilmiyor.",
  },
  steps: {
    en: ["On the SELPHY, open Wi-Fi Settings and connect it to the same access point as the Mac (WPS or the network password).", 'In your photo app, open the print dialog and choose "Canon SELPHY CP1300". If it is missing, add it under Printers & Scanners with the + button.', 'Set the paper size to match the loaded paper and print.'],
    de: ['Öffne am SELPHY die WLAN-Einstellungen und verbinde ihn mit demselben Access Point wie den Mac (WPS oder WLAN-Passwort).', 'Öffne in deiner Foto-App den Druckdialog und wähle „Canon SELPHY CP1300“. Fehlt er, füge ihn unter „Drucker & Scanner“ mit + hinzu.', 'Stelle das Papierformat passend zum eingelegten Papier ein und drucke.'],
    fr: ["Sur la SELPHY, ouvrez les réglages Wi-Fi et connectez-la au même point d'accès que le Mac (WPS ou mot de passe du réseau).", "Dans votre app photo, ouvrez la fenêtre d'impression et choisissez « Canon SELPHY CP1300 ». Si elle n'apparaît pas, ajoutez-la dans « Imprimantes et scanners » avec le bouton +.", 'Choisissez le format correspondant au papier chargé et imprimez.'],
    es: ['En la SELPHY, abre los ajustes Wi-Fi y conéctala al mismo punto de acceso que el Mac (WPS o la contraseña de la red).', 'En tu app de fotos, abre el cuadro de impresión y elige «Canon SELPHY CP1300». Si no aparece, añádela en «Impresoras y escáneres» con el botón +.', 'Ajusta el tamaño de papel al papel cargado e imprime.'],
    it: ["Sulla SELPHY apri le impostazioni Wi-Fi e collegala allo stesso access point del Mac (WPS o password della rete).", "Nell'app foto apri la finestra di stampa e scegli «Canon SELPHY CP1300». Se non compare, aggiungila in «Stampanti e scanner» con il pulsante +.", 'Imposta il formato carta in base alla carta caricata e stampa.'],
    ja: ['SELPHY の Wi-Fi 設定を開き、Mac と同じアクセスポイントに接続します（WPS またはネットワークのパスワード）。', '写真アプリで印刷ダイアログを開き、「Canon SELPHY CP1300」を選びます。表示されない場合は「プリンタとスキャナ」で＋ボタンから追加します。', 'セットした用紙に合わせて用紙サイズを設定し、印刷します。'],
    nl: ['Open op de SELPHY de wifi-instellingen en verbind hem met hetzelfde toegangspunt als de Mac (WPS of het netwerkwachtwoord).', 'Open in je foto-app het afdrukvenster en kies "Canon SELPHY CP1300". Staat hij er niet bij, voeg hem dan toe bij "Printers en scanners" met de knop +.', 'Stel het papierformaat in op het geplaatste papier en druk af.'],
    pt: ['Na SELPHY, abra as configurações de Wi-Fi e conecte-a ao mesmo ponto de acesso do Mac (WPS ou a senha da rede).', 'No app de fotos, abra a janela de impressão e escolha "Canon SELPHY CP1300". Se não aparecer, adicione-a em "Impressoras e Scanners" com o botão +.', 'Defina o tamanho do papel conforme o papel carregado e imprima.'],
    tr: ["SELPHY'de Wi-Fi ayarlarını aç ve yazıcıyı Mac ile aynı erişim noktasına bağla (WPS veya ağ şifresi).", 'Fotoğraf uygulamanda yazdırma penceresini aç ve "Canon SELPHY CP1300"ü seç. Görünmüyorsa Yazıcılar ve Tarayıcılar\'da + düğmesiyle ekle.', 'Kâğıt boyutunu takılı kâğıda göre ayarla ve yazdır.'],
  },
  source: { label: 'Canon Hong Kong: Printing from a Computer via Wi-Fi (Macintosh) (SELPHY CP1300)', url: 'https://hk.canon/en/support/8203570200' },
  reported: '2017-08',
};

// ---------------------------------------------------------------- Logitech C270, Linux

const c270Linux: Report = {
  system: 'linux', status: 'works',
  summary: {
    en: "The Ubuntu wiki's Logitech webcam table reports the C270 working out of the box with the standard uvcvideo driver on Ubuntu 10.04, with photos and video in Cheese; its microphone had to be picked as the input in the sound settings.",
    de: 'Die Logitech-Webcam-Tabelle im Ubuntu-Wiki meldet, dass die C270 unter Ubuntu 10.04 mit dem Standardtreiber uvcvideo sofort funktioniert, mit Fotos und Videos in Cheese; das Mikrofon musste in den Toneinstellungen als Eingang gewählt werden.',
    fr: "Le tableau des webcams Logitech du wiki Ubuntu indique que la C270 fonctionne d'emblée avec le pilote standard uvcvideo sous Ubuntu 10.04, photos et vidéo comprises dans Cheese ; son micro devait être choisi comme entrée dans les réglages du son.",
    es: 'La tabla de webcams Logitech de la wiki de Ubuntu indica que la C270 funciona sin más con el controlador estándar uvcvideo en Ubuntu 10.04, con fotos y vídeo en Cheese; su micrófono había que elegirlo como entrada en los ajustes de sonido.',
    it: "La tabella delle webcam Logitech del wiki di Ubuntu riporta che la C270 funziona subito con il driver standard uvcvideo su Ubuntu 10.04, con foto e video in Cheese; il microfono andava scelto come ingresso nelle impostazioni audio.",
    ja: 'Ubuntu Wiki の Logitech ウェブカメラ表では、C270 は Ubuntu 10.04 で標準の uvcvideo ドライバーによりそのまま動作し、Cheese で写真・動画も撮れたと報告されています。マイクはサウンド設定で入力として選ぶ必要がありました。',
    nl: 'De Logitech-webcamtabel op de Ubuntu-wiki meldt dat de C270 op Ubuntu 10.04 direct werkt met de standaarddriver uvcvideo, met foto\'s en video in Cheese; de microfoon moest in de geluidsinstellingen als invoer worden gekozen.',
    pt: 'A tabela de webcams Logitech da wiki do Ubuntu informa que a C270 funciona de imediato com o driver padrão uvcvideo no Ubuntu 10.04, com fotos e vídeo no Cheese; o microfone precisava ser escolhido como entrada nas configurações de som.',
    tr: "Ubuntu wiki'sindeki Logitech web kamerası tablosu, C270'in Ubuntu 10.04'te standart uvcvideo sürücüsüyle kutudan çıktığı gibi çalıştığını, Cheese'de fotoğraf ve video çekilebildiğini bildiriyor; mikrofonun ses ayarlarında giriş olarak seçilmesi gerekmiş.",
  },
  source: { label: 'Ubuntu Wiki: Logitech webcam support', url: 'https://wiki.ubuntu.com/HardwareSupportComponentsMultimediaWebCamerasLogitech' },
  reported: '2011-08',
};

// ---------------------------------------------------------------- Run

export const run20261231b: Device[] = [
  {
    slug: 'canon-imageclass-lbp6230dn', type: 'printers', brand: 'Canon', model: 'imageCLASS LBP6230dn', kind: LASER,
    reports: [
      canonUfrW11('imageCLASS LBP6230dn', 'V21.46', 'Canon Asia: [Windows 64bit] LBP6230dn UFRII LT Printer Driver Ver.21.46', 'https://asia.canon/en/support/0101059301', '2025-01'),
      canonUfrMac('imageCLASS LBP6230dn'),
      canonUfrLinux('imageCLASS LBP6230dn'),
    ],
  },
  {
    slug: 'canon-imageclass-lbp151dw', type: 'printers', brand: 'Canon', model: 'imageCLASS LBP151dw', kind: LASER,
    reports: [
      canonUfrW11('imageCLASS LBP151dw', 'V21.55', 'Canon Asia: [Windows 64bit] LBP151dw UFRII LT Printer Driver Ver.21.55', 'https://asia.canon/en/support/0100719501', '2025-02'),
      canonUfrMac('imageCLASS LBP151dw'),
      canonUfrLinux('imageCLASS LBP151dw'),
    ],
  },
  {
    slug: 'canon-imageclass-lbp113w', type: 'printers', brand: 'Canon', model: 'imageCLASS LBP113w', kind: LASER,
    reports: [
      canonUfrW11('imageCLASS LBP113w', 'V30.10', 'Canon Asia: [Windows 64bit] LBP113w/LBP913w UFRII LT Printer Driver Ver.30.10', 'https://asia.canon/en/support/0100987201', '2025-02'),
      canonUfrMac('imageCLASS LBP113w'),
      canonUfrLinux('imageCLASS LBP113w'),
    ],
  },
];

export const run20261231bExtra: Record<string, Report[]> = {
  // HP (Linux-only pages)
  'hp-deskjet-1510': [deskjet1510W11],
  'hp-deskjet-3050-j610': [deskjet3050Mac],
  // Canon
  'canon-pixma-mx452': [mx452Mac],
  'canon-selphy-cp1300': [cp1300Mac],
  'canon-imageclass-lbp6030w': [canonUfrLinux('imageCLASS LBP6030w')],
  // Webcam
  'logitech-c270': [c270Linux],
  // Focusrite, Linux (kernel scarlett2 driver)
  'focusrite-scarlett-18i20-3rd-gen': [scarlettLinux('Scarlett 18i20 3rd Gen')],
  'focusrite-scarlett-8i6-3rd-gen': [scarlettLinux('Scarlett 8i6 3rd Gen')],
  'focusrite-scarlett-18i8-3rd-gen': [scarlettLinux('Scarlett 18i8 3rd Gen')],
  'focusrite-scarlett-6i6-2nd-gen': [scarlettLinux('Scarlett 6i6 2nd Gen')],
  'focusrite-vocaster-one': [scarlettLinux('Vocaster One')],
  'focusrite-clarett-plus-2pre': [scarlettLinux('Clarett+ 2Pre')],
};
