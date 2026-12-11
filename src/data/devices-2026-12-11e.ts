// Run 2026-12-11e: Windows 11 / macOS reports for older Canon (PIXMA MP, SELPHY, LBP), Samsung ML, Brother DCP and HP LaserJet models.
// Every report links to the thread it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';

const AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const LASER_AIO: Localized<string> = { en: 'Laser all-in-one', de: 'Laser-Multifunktionsgerät', fr: 'Multifonction laser', es: 'Multifunción láser', it: 'Multifunzione laser', ja: 'レーザー複合機', nl: 'Laser-all-in-one', pt: 'Multifuncional a laser', tr: 'Lazer çok fonksiyonlu' };
const LASER: Localized<string> = { en: 'Mono laser printer', de: 'S/W-Laserdrucker', fr: 'Imprimante laser monochrome', es: 'Impresora láser monocromo', it: 'Stampante laser monocromatica', ja: 'モノクロレーザープリンター', nl: 'Zwart-wit laserprinter', pt: 'Impressora laser monocromática', tr: 'Siyah-beyaz lazer yazıcı' };
const PHOTO: Localized<string> = { en: 'Compact photo printer', de: 'Kompakter Fotodrucker', fr: 'Imprimante photo compacte', es: 'Impresora fotográfica compacta', it: 'Stampante fotografica compatta', ja: 'コンパクトフォトプリンター', nl: 'Compacte fotoprinter', pt: 'Impressora fotográfica compacta', tr: 'Kompakt fotoğraf yazıcısı' };

export const run20261211e: Device[] = [
  {
    slug: 'canon-lbp2900', type: 'printers', brand: 'Canon', model: 'i-SENSYS LBP2900 / LBP2900B', kind: LASER,
    reports: [
      {
        system: 'macos', status: 'broken',
        summary: {
          en: "Canon publishes no macOS driver for the LBP2900 (its specifications list only Windows and Linux), and the Apple Community thread on macOS Ventura ended without a confirmed way to print from a Mac directly.",
          de: 'Canon bietet für den LBP2900 keinen macOS-Treiber an (laut Datenblatt nur Windows und Linux), und der Apple-Community-Thread zu macOS Ventura endete ohne bestätigten Weg, direkt vom Mac zu drucken.',
          fr: "Canon ne publie aucun pilote macOS pour la LBP2900 (ses caractéristiques ne citent que Windows et Linux), et la discussion Apple Community sur macOS Ventura s'est terminée sans solution confirmée pour imprimer directement depuis un Mac.",
          es: 'Canon no publica controlador para macOS de la LBP2900 (sus especificaciones solo mencionan Windows y Linux), y el hilo de Apple Community sobre macOS Ventura terminó sin una forma confirmada de imprimir directamente desde un Mac.',
          it: 'Canon non pubblica alcun driver macOS per la LBP2900 (le specifiche indicano solo Windows e Linux), e la discussione su Apple Community relativa a macOS Ventura si è chiusa senza un modo confermato per stampare direttamente da un Mac.',
          ja: 'Canon は LBP2900 用の macOS ドライバーを提供しておらず（仕様では Windows と Linux のみ）、macOS Ventura に関する Apple コミュニティのスレッドでも Mac から直接印刷できる確実な方法は見つかりませんでした。',
          nl: 'Canon biedt geen macOS-driver voor de LBP2900 (de specificaties noemen alleen Windows en Linux), en de Apple Community-discussie over macOS Ventura eindigde zonder bevestigde manier om rechtstreeks vanaf een Mac te printen.',
          pt: 'A Canon não publica driver para macOS da LBP2900 (as especificações citam apenas Windows e Linux), e o tópico da Apple Community sobre o macOS Ventura terminou sem uma forma confirmada de imprimir diretamente de um Mac.',
          tr: 'Canon LBP2900 için macOS sürücüsü yayınlamıyor (teknik özelliklerde yalnızca Windows ve Linux yer alıyor) ve macOS Ventura ile ilgili Apple Community konusu, Mac\'ten doğrudan yazdırmanın onaylanmış bir yolu bulunmadan kapandı.',
        },
        source: { label: 'Apple Community', url: 'https://discussions.apple.com/thread/255000694' },
        reported: '2023-07',
      },
    ],
  },
  {
    slug: 'canon-imageclass-lbp6200d', type: 'printers', brand: 'Canon', model: 'imageCLASS LBP6200d', kind: LASER,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Canon's January 2025 Windows 11 driver installed but the printer was never found, even over USB; the owner reports that an older Canon driver for the model does work (Canon itself lists the LBP6200d as retired).",
          de: 'Canons Windows-11-Treiber vom Januar 2025 ließ sich installieren, fand den Drucker aber nicht einmal per USB; der Besitzer berichtet, dass ein älterer Canon-Treiber für das Modell funktioniert (Canon führt den LBP6200d selbst als ausgelaufen).',
          fr: "Le pilote Windows 11 de Canon de janvier 2025 s'installait mais ne trouvait jamais l'imprimante, même en USB ; le propriétaire indique qu'un pilote Canon plus ancien pour ce modèle fonctionne (Canon considère la LBP6200d comme retirée).",
          es: 'El controlador de Windows 11 de Canon de enero de 2025 se instalaba pero nunca encontraba la impresora, ni siquiera por USB; el propietario indica que un controlador Canon más antiguo para el modelo sí funciona (Canon considera retirada la LBP6200d).',
          it: "Il driver Canon per Windows 11 di gennaio 2025 si installava ma non trovava mai la stampante, nemmeno via USB; il proprietario riferisce che un driver Canon più vecchio per il modello funziona (Canon considera la LBP6200d fuori produzione).",
          ja: 'Canon の 2025 年 1 月版 Windows 11 用ドライバーはインストールできても、USB 接続でさえプリンターが認識されませんでした。所有者によると、この機種用の古い Canon ドライバーなら動作します（Canon は LBP6200d をサポート終了機種としています）。',
          nl: 'Canons Windows 11-driver van januari 2025 liet zich installeren, maar vond de printer nooit, zelfs niet via USB; de eigenaar meldt dat een oudere Canon-driver voor het model wel werkt (Canon beschouwt de LBP6200d als uit productie).',
          pt: 'O driver de Windows 11 da Canon de janeiro de 2025 instalava, mas nunca encontrava a impressora, nem por USB; o dono relata que um driver Canon mais antigo para o modelo funciona (a própria Canon considera a LBP6200d descontinuada).',
          tr: 'Canon\'un Ocak 2025 tarihli Windows 11 sürücüsü kuruldu ama yazıcıyı USB üzerinden bile bulamadı; sahibi, model için daha eski bir Canon sürücüsünün çalıştığını bildiriyor (Canon LBP6200d\'yi desteği bitmiş model olarak görüyor).',
        },
        steps: {
          en: ['Uninstall the newest LBP6200d driver.', "On Canon's LBP6200d support page, download an older driver version instead of the January 2025 one and install it.", 'Connect the printer straight to a USB port on the PC, not through a hub.'],
          de: ['Deinstalliere den neuesten LBP6200d-Treiber.', 'Lade auf Canons Support-Seite des LBP6200d statt der Version vom Januar 2025 eine ältere Treiberversion herunter und installiere sie.', 'Schließe den Drucker direkt an einen USB-Anschluss des PCs an, nicht über einen Hub.'],
          fr: ['Désinstallez le pilote LBP6200d le plus récent.', "Sur la page d'assistance Canon de la LBP6200d, téléchargez une version plus ancienne du pilote au lieu de celle de janvier 2025 et installez-la.", "Branchez l'imprimante directement sur un port USB du PC, sans concentrateur."],
          es: ['Desinstala el controlador más reciente de la LBP6200d.', 'En la página de soporte de Canon de la LBP6200d, descarga una versión más antigua del controlador en lugar de la de enero de 2025 e instálala.', 'Conecta la impresora directamente a un puerto USB del PC, no a través de un hub.'],
          it: ['Disinstalla il driver più recente della LBP6200d.', 'Nella pagina di supporto Canon della LBP6200d scarica una versione più vecchia del driver invece di quella di gennaio 2025 e installala.', 'Collega la stampante direttamente a una porta USB del PC, non tramite un hub.'],
          ja: ['最新の LBP6200d ドライバーをアンインストールします。', 'Canon の LBP6200d サポートページから、2025 年 1 月版ではなく古いバージョンのドライバーをダウンロードしてインストールします。', 'プリンターはハブを使わず、PC の USB ポートに直接接続します。'],
          nl: ['Verwijder de nieuwste LBP6200d-driver.', 'Download op Canons supportpagina van de LBP6200d een oudere driverversie in plaats van die van januari 2025 en installeer die.', 'Sluit de printer rechtstreeks aan op een USB-poort van de pc, niet via een hub.'],
          pt: ['Desinstale o driver mais recente da LBP6200d.', 'Na página de suporte da Canon da LBP6200d, baixe uma versão mais antiga do driver em vez da de janeiro de 2025 e instale-a.', 'Conecte a impressora diretamente a uma porta USB do PC, sem hub.'],
          tr: ['En yeni LBP6200d sürücüsünü kaldır.', 'Canon\'un LBP6200d destek sayfasından Ocak 2025 sürümü yerine daha eski bir sürücü sürümünü indirip kur.', 'Yazıcıyı hub kullanmadan doğrudan bilgisayarın bir USB portuna bağla.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/imageCLASS-LBP6200d-Windows-11-driver-not-compatible/m-p/541210' },
        reported: '2025-03',
      },
    ],
  },
  {
    slug: 'canon-pixma-mp240', type: 'printers', brand: 'Canon', model: 'PIXMA MP240', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Canon's last full drivers for the MP240 are for Windows 8.1; one Windows 11 owner installed the 8.1 64-bit driver plus MP Navigator EX, printing worked at once, and scanning started working after adding a scanner app from the Microsoft Store.",
          de: 'Canons letzte vollständige Treiber für den MP240 sind für Windows 8.1; ein Besitzer mit Windows 11 installierte den 64-Bit-Treiber für 8.1 und MP Navigator EX – Drucken ging sofort, Scannen funktionierte, nachdem er eine Scanner-App aus dem Microsoft Store hinzugefügt hatte.',
          fr: "Les derniers pilotes complets de Canon pour la MP240 sont pour Windows 8.1 ; un propriétaire sous Windows 11 a installé le pilote 8.1 64 bits et MP Navigator EX : l'impression a fonctionné tout de suite, et la numérisation après l'ajout d'une application de numérisation du Microsoft Store.",
          es: 'Los últimos controladores completos de Canon para la MP240 son para Windows 8.1; un usuario de Windows 11 instaló el controlador de 8.1 de 64 bits y MP Navigator EX: la impresión funcionó enseguida y el escaneo empezó a funcionar tras añadir una aplicación de escáner de Microsoft Store.',
          it: "Gli ultimi driver completi Canon per la MP240 sono per Windows 8.1; un proprietario con Windows 11 ha installato il driver 8.1 a 64 bit e MP Navigator EX: la stampa ha funzionato subito e la scansione dopo aver aggiunto un'app scanner dal Microsoft Store.",
          ja: 'MP240 向けの Canon の最後のフルドライバーは Windows 8.1 用です。Windows 11 のあるユーザーは 8.1 用 64 ビットドライバーと MP Navigator EX をインストールし、印刷はすぐに動作、スキャンは Microsoft Store のスキャナーアプリを追加した後に動作しました。',
          nl: 'Canons laatste volledige drivers voor de MP240 zijn voor Windows 8.1; een eigenaar met Windows 11 installeerde de 64-bits 8.1-driver en MP Navigator EX – afdrukken werkte meteen, scannen nadat hij een scanner-app uit de Microsoft Store had toegevoegd.',
          pt: 'Os últimos drivers completos da Canon para a MP240 são para Windows 8.1; um dono com Windows 11 instalou o driver de 64 bits do 8.1 e o MP Navigator EX: a impressão funcionou na hora e a digitalização passou a funcionar depois de adicionar um app de scanner da Microsoft Store.',
          tr: 'Canon\'un MP240 için son tam sürücüleri Windows 8.1 içindir; Windows 11 kullanan bir sahibi 8.1 64 bit sürücüsünü ve MP Navigator EX\'i kurdu, yazdırma hemen çalıştı, tarama ise Microsoft Store\'dan bir tarayıcı uygulaması ekledikten sonra çalışmaya başladı.',
        },
        steps: {
          en: ["From Canon's MP240 support page, set the OS to Windows 8.1 (64-bit) and install the printer driver and MP Navigator EX.", 'Print a test page; printing should work now.', 'If MP Navigator EX does not start or finds no scanner, install a scanner app from the Microsoft Store (the poster calls it "Windows Scanner"), then try MP Navigator EX again.', 'The poster notes not every feature may be fully compatible.'],
          de: ['Wähle auf Canons Support-Seite des MP240 Windows 8.1 (64 Bit) und installiere den Druckertreiber und MP Navigator EX.', 'Drucke eine Testseite; Drucken sollte jetzt funktionieren.', 'Startet MP Navigator EX nicht oder findet keinen Scanner, installiere eine Scanner-App aus dem Microsoft Store (der Verfasser nennt sie „Windows Scanner“) und versuche MP Navigator EX erneut.', 'Laut Verfasser ist eventuell nicht jede Funktion voll kompatibel.'],
          fr: ["Sur la page d'assistance Canon de la MP240, choisissez Windows 8.1 (64 bits) et installez le pilote d'imprimante et MP Navigator EX.", "Imprimez une page de test ; l'impression devrait fonctionner.", "Si MP Navigator EX ne démarre pas ou ne trouve pas de scanner, installez une application de numérisation du Microsoft Store (l'auteur l'appelle « Windows Scanner »), puis relancez MP Navigator EX.", "L'auteur précise que toutes les fonctions ne sont peut-être pas entièrement compatibles."],
          es: ['En la página de soporte de Canon de la MP240, elige Windows 8.1 (64 bits) e instala el controlador de impresora y MP Navigator EX.', 'Imprime una página de prueba; la impresión debería funcionar.', 'Si MP Navigator EX no se abre o no encuentra el escáner, instala una aplicación de escáner de Microsoft Store (el autor la llama «Windows Scanner») y vuelve a probar MP Navigator EX.', 'El autor advierte que quizá no todas las funciones sean totalmente compatibles.'],
          it: ['Nella pagina di supporto Canon della MP240 scegli Windows 8.1 (64 bit) e installa il driver della stampante e MP Navigator EX.', 'Stampa una pagina di prova; la stampa dovrebbe funzionare.', "Se MP Navigator EX non si avvia o non trova lo scanner, installa un'app scanner dal Microsoft Store (l'autore la chiama «Windows Scanner») e riprova MP Navigator EX.", "L'autore avverte che non tutte le funzioni potrebbero essere pienamente compatibili."],
          ja: ['Canon の MP240 サポートページで OS を Windows 8.1（64 ビット）にして、プリンタードライバーと MP Navigator EX をインストールします。', 'テストページを印刷します。これで印刷はできるはずです。', 'MP Navigator EX が起動しない、またはスキャナーが見つからない場合は、Microsoft Store のスキャナーアプリ（投稿者は「Windows Scanner」と呼んでいます）をインストールしてから、もう一度 MP Navigator EX を試します。', '投稿者によると、すべての機能が完全に互換とは限りません。'],
          nl: ['Kies op Canons supportpagina van de MP240 Windows 8.1 (64-bits) en installeer het printerstuurprogramma en MP Navigator EX.', 'Druk een testpagina af; afdrukken zou nu moeten werken.', 'Start MP Navigator EX niet of vindt het geen scanner, installeer dan een scanner-app uit de Microsoft Store (de schrijver noemt die "Windows Scanner") en probeer MP Navigator EX opnieuw.', 'Volgens de schrijver is misschien niet elke functie volledig compatibel.'],
          pt: ['Na página de suporte da Canon da MP240, escolha Windows 8.1 (64 bits) e instale o driver da impressora e o MP Navigator EX.', 'Imprima uma página de teste; a impressão deve funcionar.', 'Se o MP Navigator EX não abrir ou não achar o scanner, instale um app de scanner da Microsoft Store (o autor o chama de "Windows Scanner") e tente o MP Navigator EX de novo.', 'O autor avisa que talvez nem todas as funções sejam totalmente compatíveis.'],
          tr: ['Canon\'un MP240 destek sayfasında işletim sistemi olarak Windows 8.1 (64 bit) seç, yazıcı sürücüsünü ve MP Navigator EX\'i kur.', 'Bir test sayfası yazdır; yazdırma artık çalışmalı.', 'MP Navigator EX açılmazsa veya tarayıcıyı bulamazsa, Microsoft Store\'dan bir tarayıcı uygulaması kur (yazan kişi "Windows Scanner" diyor) ve MP Navigator EX\'i yeniden dene.', 'Yazan kişiye göre her özellik tam uyumlu olmayabilir.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/PIXMA-MP240-will-no-longer-scan-after-upgrading-to-Windows-11/m-p/582122' },
        reported: '2026-01',
      },
    ],
  },
  {
    slug: 'canon-pixma-mp250', type: 'printers', brand: 'Canon', model: 'PIXMA MP250', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'partial',
        summary: {
          en: "Canon says the retired MP250 is not compatible with Windows 11; one owner can still print and scan single pages with the driver Windows supplies, but Canon's one-click and multi-page PDF scanning no longer work.",
          de: 'Laut Canon ist der ausgelaufene MP250 nicht mit Windows 11 kompatibel; ein Besitzer kann mit dem von Windows gelieferten Treiber weiterhin drucken und einzelne Seiten scannen, aber Canons One-Click-Scan und mehrseitige PDF-Scans funktionieren nicht mehr.',
          fr: "Selon Canon, la MP250 retirée n'est pas compatible avec Windows 11 ; un propriétaire peut encore imprimer et numériser page par page avec le pilote fourni par Windows, mais la numérisation en un clic et en PDF multipage de Canon ne fonctionne plus.",
          es: 'Según Canon, la MP250 retirada no es compatible con Windows 11; un usuario aún puede imprimir y escanear páginas sueltas con el controlador que aporta Windows, pero el escaneo con un clic y a PDF de varias páginas de Canon ya no funciona.',
          it: 'Secondo Canon la MP250, fuori produzione, non è compatibile con Windows 11; un proprietario riesce ancora a stampare e a scansionare singole pagine con il driver fornito da Windows, ma la scansione con un clic e in PDF multipagina di Canon non funziona più.',
          ja: 'Canon によると、サポート終了の MP250 は Windows 11 に対応していません。あるユーザーは Windows が提供するドライバーで印刷と 1 ページずつのスキャンはできていますが、Canon のワンクリックスキャンや複数ページの PDF スキャンは使えなくなりました。',
          nl: 'Volgens Canon is de uit productie genomen MP250 niet compatibel met Windows 11; een eigenaar kan met de driver van Windows nog afdrukken en losse pagina\'s scannen, maar Canons one-click-scan en scannen naar PDF met meerdere pagina\'s werken niet meer.',
          pt: 'Segundo a Canon, a MP250 descontinuada não é compatível com o Windows 11; um dono ainda consegue imprimir e digitalizar páginas avulsas com o driver fornecido pelo Windows, mas a digitalização com um clique e em PDF de várias páginas da Canon não funciona mais.',
          tr: 'Canon\'a göre desteği biten MP250 Windows 11 ile uyumlu değil; bir sahibi Windows\'un sağladığı sürücüyle hâlâ yazdırabiliyor ve tek tek sayfa tarayabiliyor, ancak Canon\'un tek tıkla tarama ve çok sayfalı PDF tarama özellikleri artık çalışmıyor.',
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/Pixma-250-scanner/td-p/367284' },
        reported: '2022-03',
      },
    ],
  },
  {
    slug: 'canon-selphy-cp1500', type: 'printers', brand: 'Canon', model: 'SELPHY CP1500', kind: PHOTO,
    reports: [
      {
        system: 'windows-11', status: 'partial',
        summary: {
          en: "Canon offers no Windows 11 driver for the CP1500, and after a Windows 11 update the built-in Microsoft IPP Class Driver only offers Letter size in grayscale, so color postcard prints are not possible; the suggested CP1300 driver did not work and one owner went back to Windows 10.",
          de: 'Canon bietet für den CP1500 keinen Windows-11-Treiber, und nach einem Windows-11-Update bietet der integrierte Microsoft-IPP-Klassentreiber nur noch Letter-Format in Graustufen, sodass farbige Postkartendrucke nicht möglich sind; der vorgeschlagene CP1300-Treiber half nicht, ein Besitzer kehrte zu Windows 10 zurück.',
          fr: "Canon ne propose pas de pilote Windows 11 pour la CP1500, et après une mise à jour de Windows 11 le pilote intégré Microsoft IPP Class Driver n'offre plus que le format Letter en niveaux de gris : impossible d'imprimer des cartes postales en couleur ; le pilote CP1300 suggéré n'a pas fonctionné et un propriétaire est revenu à Windows 10.",
          es: 'Canon no ofrece controlador de Windows 11 para la CP1500, y tras una actualización de Windows 11 el controlador integrado Microsoft IPP Class Driver solo ofrece tamaño Carta en escala de grises, así que no se pueden imprimir postales en color; el controlador de la CP1300 sugerido no funcionó y un usuario volvió a Windows 10.',
          it: 'Canon non offre un driver per Windows 11 per la CP1500 e, dopo un aggiornamento di Windows 11, il driver integrato Microsoft IPP Class Driver offre solo il formato Letter in scala di grigi, quindi non si possono stampare cartoline a colori; il driver CP1300 suggerito non ha funzionato e un proprietario è tornato a Windows 10.',
          ja: 'Canon は CP1500 用の Windows 11 ドライバーを提供しておらず、Windows 11 の更新後は内蔵の Microsoft IPP クラスドライバーでレターサイズのグレースケールしか選べないため、カラーのはがき印刷ができません。提案された CP1300 用ドライバーも使えず、ある所有者は Windows 10 に戻しました。',
          nl: 'Canon biedt geen Windows 11-driver voor de CP1500, en na een Windows 11-update biedt de ingebouwde Microsoft IPP Class Driver alleen nog Letter-formaat in grijstinten, dus kleurenprints op ansichtkaartformaat lukken niet; de voorgestelde CP1300-driver werkte niet en een eigenaar ging terug naar Windows 10.',
          pt: 'A Canon não oferece driver de Windows 11 para a CP1500 e, após uma atualização do Windows 11, o driver integrado Microsoft IPP Class Driver só oferece tamanho Carta em tons de cinza, então não é possível imprimir cartões-postais coloridos; o driver da CP1300 sugerido não funcionou e um dono voltou ao Windows 10.',
          tr: 'Canon CP1500 için Windows 11 sürücüsü sunmuyor; bir Windows 11 güncellemesinden sonra yerleşik Microsoft IPP Class Driver yalnızca gri tonlamalı Letter boyutu sunuyor, bu yüzden renkli kartpostal baskısı yapılamıyor; önerilen CP1300 sürücüsü işe yaramadı ve bir kullanıcı Windows 10\'a geri döndü.',
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/12363813' },
        reported: '2025-10',
      },
    ],
  },
  {
    slug: 'samsung-ml-3050nd', type: 'printers', brand: 'Samsung', model: 'ML-3050ND', kind: LASER,
    reports: [
      {
        system: 'windows-11', status: 'partial',
        summary: {
          en: "After upgrading to Windows 11, HP's Samsung installer detected the printer but stalled with a warning; adding it by IP address with Windows' generic PostScript driver lets it print, but only single-sided.",
          de: 'Nach dem Upgrade auf Windows 11 erkannte HPs Samsung-Installer den Drucker, blieb aber mit einer Warnung hängen; per IP-Adresse mit dem generischen PostScript-Treiber von Windows hinzugefügt, druckt er – allerdings nur einseitig.',
          fr: "Après la mise à niveau vers Windows 11, l'installateur Samsung d'HP détectait l'imprimante mais se bloquait sur un avertissement ; ajoutée par adresse IP avec le pilote PostScript générique de Windows, elle imprime, mais seulement en recto.",
          es: 'Tras actualizar a Windows 11, el instalador de Samsung de HP detectaba la impresora pero se quedaba parado con una advertencia; añadida por dirección IP con el controlador PostScript genérico de Windows imprime, pero solo a una cara.',
          it: "Dopo l'aggiornamento a Windows 11, l'installer Samsung di HP rilevava la stampante ma si bloccava con un avviso; aggiunta tramite indirizzo IP con il driver PostScript generico di Windows stampa, ma solo fronte.",
          ja: 'Windows 11 にアップグレード後、HP の Samsung 用インストーラーはプリンターを検出するものの警告で止まってしまいました。IP アドレスで追加して Windows の汎用 PostScript ドライバーを使うと印刷できますが、片面のみです。',
          nl: 'Na de upgrade naar Windows 11 vond HP\'s Samsung-installatieprogramma de printer wel, maar bleef het hangen met een waarschuwing; via het IP-adres toegevoegd met de generieke PostScript-driver van Windows drukt hij af, maar alleen enkelzijdig.',
          pt: 'Depois de atualizar para o Windows 11, o instalador Samsung da HP detectava a impressora mas travava com um aviso; adicionada pelo endereço IP com o driver PostScript genérico do Windows, ela imprime, mas só frente.',
          tr: 'Windows 11\'e yükselttikten sonra HP\'nin Samsung yükleyicisi yazıcıyı algıladı ama bir uyarıyla takıldı; yazıcı IP adresiyle ve Windows\'un genel PostScript sürücüsüyle eklendiğinde yazdırıyor, ancak yalnızca tek yüze.',
        },
        steps: {
          en: ['Find the printer\'s IP address (on its network configuration page).', 'In Windows, go to Settings › Bluetooth & devices › Printers & scanners › Add device › Add manually, and add a printer using its IP address.', 'When asked for a driver, pick a generic PostScript driver included with Windows.', 'Two-sided (duplex) printing is not available this way.'],
          de: ['Ermittle die IP-Adresse des Druckers (auf seiner Netzwerk-Konfigurationsseite).', 'Gehe in Windows zu Einstellungen › Bluetooth und Geräte › Drucker und Scanner › Gerät hinzufügen › Manuell hinzufügen und füge einen Drucker über seine IP-Adresse hinzu.', 'Wähle bei der Treiberauswahl einen generischen PostScript-Treiber, der bei Windows dabei ist.', 'Beidseitiger Druck (Duplex) ist auf diese Weise nicht verfügbar.'],
          fr: ["Trouvez l'adresse IP de l'imprimante (sur sa page de configuration réseau).", 'Dans Windows, allez dans Paramètres › Bluetooth et appareils › Imprimantes et scanners › Ajouter un appareil › Ajouter manuellement, et ajoutez une imprimante par son adresse IP.', 'Quand un pilote est demandé, choisissez un pilote PostScript générique fourni avec Windows.', "L'impression recto verso n'est pas disponible de cette façon."],
          es: ['Busca la dirección IP de la impresora (en su página de configuración de red).', 'En Windows, ve a Configuración › Bluetooth y dispositivos › Impresoras y escáneres › Agregar dispositivo › Agregar manualmente, y añade una impresora por su dirección IP.', 'Cuando pida un controlador, elige un controlador PostScript genérico incluido en Windows.', 'La impresión a doble cara no está disponible de esta forma.'],
          it: ["Trova l'indirizzo IP della stampante (nella sua pagina di configurazione di rete).", 'In Windows vai in Impostazioni › Bluetooth e dispositivi › Stampanti e scanner › Aggiungi dispositivo › Aggiungi manualmente e aggiungi una stampante tramite il suo indirizzo IP.', 'Quando viene chiesto un driver, scegli un driver PostScript generico incluso in Windows.', 'La stampa fronte/retro non è disponibile in questo modo.'],
          ja: ['プリンターの IP アドレスを確認します（ネットワーク設定ページに表示されます）。', 'Windows の［設定］›［Bluetooth とデバイス］›［プリンターとスキャナー］›［デバイスの追加］›［手動で追加］から、IP アドレスを使ってプリンターを追加します。', 'ドライバーを選ぶ画面では、Windows に含まれる汎用の PostScript ドライバーを選びます。', 'この方法では両面印刷は使えません。'],
          nl: ['Zoek het IP-adres van de printer op (op de netwerkconfiguratiepagina).', 'Ga in Windows naar Instellingen › Bluetooth en apparaten › Printers en scanners › Apparaat toevoegen › Handmatig toevoegen en voeg een printer toe via het IP-adres.', 'Kies bij de driverkeuze een generieke PostScript-driver die bij Windows zit.', 'Dubbelzijdig afdrukken is op deze manier niet beschikbaar.'],
          pt: ['Descubra o endereço IP da impressora (na página de configuração de rede dela).', 'No Windows, vá em Configurações › Bluetooth e dispositivos › Impressoras e scanners › Adicionar dispositivo › Adicionar manualmente e adicione uma impressora pelo endereço IP.', 'Quando pedir um driver, escolha um driver PostScript genérico incluído no Windows.', 'A impressão frente e verso não fica disponível dessa forma.'],
          tr: ['Yazıcının IP adresini bul (ağ yapılandırma sayfasında yazar).', 'Windows\'ta Ayarlar › Bluetooth ve cihazlar › Yazıcılar ve tarayıcılar › Cihaz ekle › El ile ekle yolunu izleyip yazıcıyı IP adresiyle ekle.', 'Sürücü sorulduğunda Windows ile gelen genel bir PostScript sürücüsü seç.', 'Bu yöntemle çift taraflı baskı kullanılamıyor.'],
        },
        source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Samsung-ML-3050ND-Drivers-on-Windows-11/td-p/8369060' },
        reported: '2022-04',
      },
    ],
  },
  {
    slug: 'brother-dcp-1512e', type: 'printers', brand: 'Brother', model: 'DCP-1512E', kind: LASER_AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: 'Printing and copying worked on Windows 11 but scanning failed with "Failed to connect to the device"; the owner fixed it by fully removing all Brother software and reinstalling the 32-bit Windows 10 version of Brother\'s package.',
          de: 'Drucken und Kopieren liefen unter Windows 11, aber Scannen scheiterte mit „Failed to connect to the device“; der Besitzer löste es, indem er sämtliche Brother-Software restlos entfernte und die 32-Bit-Version von Brothers Paket für Windows 10 neu installierte.',
          fr: "L'impression et la copie fonctionnaient sous Windows 11, mais la numérisation échouait avec « Failed to connect to the device » ; le propriétaire a résolu le problème en supprimant entièrement tous les logiciels Brother puis en réinstallant la version 32 bits pour Windows 10 du paquet Brother.",
          es: 'La impresión y la copia funcionaban en Windows 11, pero el escaneo fallaba con «Failed to connect to the device»; el propietario lo solucionó eliminando por completo todo el software de Brother y reinstalando la versión de 32 bits para Windows 10 del paquete de Brother.',
          it: 'Stampa e copia funzionavano su Windows 11, ma la scansione falliva con «Failed to connect to the device»; il proprietario ha risolto rimuovendo completamente tutto il software Brother e reinstallando la versione a 32 bit per Windows 10 del pacchetto Brother.',
          ja: 'Windows 11 で印刷とコピーはできましたが、スキャンは「Failed to connect to the device」で失敗しました。所有者は Brother のソフトウェアをすべて完全に削除し、Brother パッケージの Windows 10 用 32 ビット版を入れ直して解決しました。',
          nl: 'Afdrukken en kopiëren werkten op Windows 11, maar scannen mislukte met "Failed to connect to the device"; de eigenaar loste het op door alle Brother-software volledig te verwijderen en de 32-bits Windows 10-versie van Brothers pakket opnieuw te installeren.',
          pt: 'A impressão e a cópia funcionavam no Windows 11, mas a digitalização falhava com "Failed to connect to the device"; o dono resolveu removendo totalmente todo o software da Brother e reinstalando a versão de 32 bits para Windows 10 do pacote da Brother.',
          tr: 'Windows 11\'de yazdırma ve fotokopi çalışıyordu ama tarama "Failed to connect to the device" hatasıyla başarısız oluyordu; sahibi tüm Brother yazılımlarını tamamen kaldırıp Brother paketinin Windows 10 için 32 bit sürümünü yeniden kurarak sorunu çözdü.',
        },
        steps: {
          en: ["Remove all Brother drivers and software with Brother's uninstall tool, and clean up leftovers (the poster used an uninstaller that also clears registry entries).", 'Restart the PC.', "From Brother's support site, install the 32-bit Windows 10 version of the DCP-1512E software package.", 'Restart again and test scanning. Any scan app can be used afterwards (the poster uses NAPS2).'],
          de: ['Entferne alle Brother-Treiber und -Programme mit Brothers Deinstallationstool und beseitige Reste (der Verfasser nutzte ein Deinstallationsprogramm, das auch Registry-Einträge löscht).', 'Starte den PC neu.', 'Installiere von Brothers Support-Website die 32-Bit-Version des DCP-1512E-Softwarepakets für Windows 10.', 'Starte erneut neu und teste das Scannen. Danach kann jede Scan-App verwendet werden (der Verfasser nutzt NAPS2).'],
          fr: ["Supprimez tous les pilotes et logiciels Brother avec l'outil de désinstallation de Brother, puis nettoyez les restes (l'auteur a utilisé un désinstalleur qui efface aussi les entrées du registre).", 'Redémarrez le PC.', "Depuis le site d'assistance de Brother, installez la version 32 bits pour Windows 10 du paquet logiciel de la DCP-1512E.", "Redémarrez à nouveau et testez la numérisation. N'importe quelle application de numérisation peut ensuite être utilisée (l'auteur utilise NAPS2)."],
          es: ['Elimina todos los controladores y programas de Brother con la herramienta de desinstalación de Brother y limpia los restos (el autor usó un desinstalador que también borra entradas del registro).', 'Reinicia el PC.', 'Desde el sitio de soporte de Brother, instala la versión de 32 bits para Windows 10 del paquete de software de la DCP-1512E.', 'Reinicia de nuevo y prueba el escaneo. Después puede usarse cualquier aplicación de escaneo (el autor usa NAPS2).'],
          it: ["Rimuovi tutti i driver e i programmi Brother con lo strumento di disinstallazione di Brother e pulisci i residui (l'autore ha usato un programma di disinstallazione che cancella anche le voci di registro).", 'Riavvia il PC.', 'Dal sito di supporto Brother installa la versione a 32 bit per Windows 10 del pacchetto software della DCP-1512E.', "Riavvia di nuovo e prova la scansione. Poi si può usare qualsiasi app di scansione (l'autore usa NAPS2)."],
          ja: ['Brother のアンインストールツールで Brother のドライバーとソフトウェアをすべて削除し、残りも掃除します（投稿者はレジストリも消せるアンインストーラーを使用）。', 'PC を再起動します。', 'Brother のサポートサイトから、DCP-1512E ソフトウェアパッケージの Windows 10 用 32 ビット版をインストールします。', 'もう一度再起動してスキャンを試します。その後は好きなスキャンアプリを使えます（投稿者は NAPS2 を使用）。'],
          nl: ['Verwijder alle Brother-drivers en -software met Brothers verwijderhulpmiddel en ruim restanten op (de schrijver gebruikte een verwijderprogramma dat ook registervermeldingen wist).', 'Start de pc opnieuw op.', 'Installeer via Brothers supportsite de 32-bits Windows 10-versie van het softwarepakket voor de DCP-1512E.', 'Start opnieuw op en test het scannen. Daarna kan elke scan-app worden gebruikt (de schrijver gebruikt NAPS2).'],
          pt: ['Remova todos os drivers e programas da Brother com a ferramenta de desinstalação da Brother e limpe os restos (o autor usou um desinstalador que também apaga entradas do registro).', 'Reinicie o PC.', 'No site de suporte da Brother, instale a versão de 32 bits para Windows 10 do pacote de software da DCP-1512E.', 'Reinicie de novo e teste a digitalização. Depois, qualquer app de digitalização pode ser usado (o autor usa o NAPS2).'],
          tr: ['Brother\'ın kaldırma aracıyla tüm Brother sürücülerini ve yazılımlarını kaldır, kalıntıları da temizle (yazan kişi kayıt defteri girdilerini de silen bir kaldırma programı kullandı).', 'Bilgisayarı yeniden başlat.', 'Brother\'ın destek sitesinden DCP-1512E yazılım paketinin Windows 10 için 32 bit sürümünü kur.', 'Yeniden başlat ve taramayı dene. Sonrasında herhangi bir tarama uygulaması kullanılabilir (yazan kişi NAPS2 kullanıyor).'],
        },
        source: { label: "Tom's Hardware Forum", url: 'https://forums.tomshardware.com/threads/brother-dcp-1512e-cant-use-scanner-on-win11.3878684' },
        reported: '2025-04',
      },
    ],
  },
];

export const run20261211eExtra: Record<string, Report[]> = {
  'hp-laserjet-professional-m1132-mfp': [
    {
      system: 'windows-11', status: 'partial',
      summary: {
        en: "On Windows 11 the M1132 still prints and copies, but scanning hangs (HP's scan app stops at about 70%, Windows Scan and Paint freeze); HP's agent said there is no Windows 11 driver for it on HP's site.",
        de: 'Unter Windows 11 druckt und kopiert der M1132 weiterhin, aber das Scannen hängt (HPs Scan-App bleibt bei etwa 70 % stehen, Windows-Scan und Paint frieren ein); laut HP-Mitarbeiter gibt es auf HPs Website keinen Windows-11-Treiber dafür.',
        fr: "Sous Windows 11, la M1132 imprime et copie toujours, mais la numérisation se bloque (l'application de numérisation HP s'arrête vers 70 %, Windows Scan et Paint se figent) ; l'agent HP a indiqué qu'il n'existe pas de pilote Windows 11 pour ce modèle sur le site d'HP.",
        es: 'En Windows 11 la M1132 sigue imprimiendo y copiando, pero el escaneo se cuelga (la app de escaneo de HP se detiene hacia el 70 %, Escáner de Windows y Paint se congelan); el agente de HP dijo que no hay controlador de Windows 11 para ella en el sitio de HP.',
        it: "Su Windows 11 la M1132 stampa e copia ancora, ma la scansione si blocca (l'app di scansione HP si ferma intorno al 70 %, Scanner di Windows e Paint si bloccano); l'operatore HP ha detto che sul sito HP non c'è un driver per Windows 11.",
        ja: 'Windows 11 では M1132 の印刷とコピーはできますが、スキャンは止まってしまいます（HP のスキャンアプリは約 70% で停止し、Windows スキャンやペイントはフリーズ）。HP の担当者は、HP のサイトにこの機種の Windows 11 用ドライバーはないと回答しています。',
        nl: 'Op Windows 11 print en kopieert de M1132 nog, maar scannen loopt vast (HP\'s scan-app stopt rond 70%, Windows Scan en Paint bevriezen); de HP-medewerker zei dat er op HP\'s site geen Windows 11-driver voor is.',
        pt: 'No Windows 11 a M1132 ainda imprime e copia, mas a digitalização trava (o app de digitalização da HP para por volta de 70%, o Scanner do Windows e o Paint congelam); o agente da HP disse que não há driver de Windows 11 para ela no site da HP.',
        tr: 'Windows 11\'de M1132 hâlâ yazdırıyor ve fotokopi çekiyor, ancak tarama takılıyor (HP\'nin tarama uygulaması yaklaşık %70\'te duruyor, Windows Tarayıcı ve Paint donuyor); HP temsilcisi, HP\'nin sitesinde bu model için Windows 11 sürücüsü olmadığını söyledi.',
      },
      source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Scanning-Faxing-Copying/Windows-11-and-M1132-scanner-not-working/td-p/8276972' },
      reported: '2022-01',
    },
  ],
  'hp-laserjet-m1005-mfp': [
    {
      system: 'windows-11', status: 'partial',
      summary: {
        en: "On a new Windows 11 laptop the M1005 prints after installing HP's drivers, but the scanner part reports it is not installed; an HP community expert said only printing is supported for this model on Windows 11.",
        de: 'Auf einem neuen Windows-11-Laptop druckt der M1005 nach Installation der HP-Treiber, aber der Scannerteil meldet, er sei nicht installiert; ein Experte der HP-Community sagte, unter Windows 11 werde bei diesem Modell nur das Drucken unterstützt.',
        fr: "Sur un nouveau portable Windows 11, la M1005 imprime après installation des pilotes HP, mais la partie scanner indique qu'elle n'est pas installée ; un expert de la communauté HP a précisé que seule l'impression est prise en charge pour ce modèle sous Windows 11.",
        es: 'En un portátil nuevo con Windows 11, la M1005 imprime tras instalar los controladores de HP, pero la parte de escáner indica que no está instalada; un experto de la comunidad de HP dijo que en Windows 11 solo se admite la impresión para este modelo.',
        it: 'Su un nuovo portatile Windows 11 la M1005 stampa dopo aver installato i driver HP, ma la parte scanner risulta non installata; un esperto della community HP ha detto che su Windows 11 per questo modello è supportata solo la stampa.',
        ja: '新しい Windows 11 ノート PC で HP のドライバーをインストールすると M1005 は印刷できますが、スキャナー部分は「インストールされていない」と表示されます。HP コミュニティのエキスパートは、Windows 11 ではこの機種は印刷のみサポートされると回答しています。',
        nl: 'Op een nieuwe Windows 11-laptop print de M1005 na installatie van de HP-drivers, maar het scannergedeelte meldt dat het niet is geïnstalleerd; een expert in de HP-community zei dat op Windows 11 voor dit model alleen afdrukken wordt ondersteund.',
        pt: 'Em um notebook novo com Windows 11, a M1005 imprime após instalar os drivers da HP, mas a parte do scanner diz que não está instalada; um especialista da comunidade HP disse que no Windows 11 só a impressão é suportada para este modelo.',
        tr: 'Yeni bir Windows 11 dizüstü bilgisayarda HP sürücüleri kurulduktan sonra M1005 yazdırıyor, ancak tarayıcı kısmı kurulu olmadığını bildiriyor; HP topluluğundaki bir uzman, Windows 11\'de bu model için yalnızca yazdırmanın desteklendiğini söyledi.',
      },
      source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/M1005-MFP-WIN11/m-p/9078494' },
    },
  ],
  'canon-canoscan-lide-210': [
    {
      system: 'windows-11', status: 'workaround',
      summary: {
        en: "Canon has no Windows 11 driver for the retired LiDE 210, but a Canon community expert's tip — installing the Windows 10 scanner driver Ver.17.0.5 — worked for another owner, with the warning that not every feature may work.",
        de: 'Canon hat für den ausgelaufenen LiDE 210 keinen Windows-11-Treiber, aber der Tipp eines Experten der Canon-Community – den Windows-10-Scannertreiber Ver.17.0.5 zu installieren – funktionierte bei einem anderen Besitzer, mit dem Hinweis, dass eventuell nicht jede Funktion läuft.',
        fr: "Canon n'a pas de pilote Windows 11 pour le LiDE 210 retiré, mais le conseil d'un expert de la communauté Canon – installer le pilote de scanner Windows 10 Ver.17.0.5 – a fonctionné pour un autre propriétaire, avec l'avertissement que toutes les fonctions ne marchent peut-être pas.",
        es: 'Canon no tiene controlador de Windows 11 para el LiDE 210 retirado, pero el consejo de un experto de la comunidad de Canon —instalar el controlador de escáner de Windows 10 Ver.17.0.5— funcionó para otro usuario, con la advertencia de que quizá no funcionen todas las funciones.',
        it: "Canon non ha un driver per Windows 11 per il LiDE 210 fuori produzione, ma il consiglio di un esperto della community Canon – installare il driver scanner per Windows 10 Ver.17.0.5 – ha funzionato per un altro proprietario, con l'avvertenza che non tutte le funzioni potrebbero andare.",
        ja: 'Canon はサポート終了の LiDE 210 用 Windows 11 ドライバーを提供していませんが、Canon コミュニティのエキスパートによる「Windows 10 用スキャナードライバー Ver.17.0.5 を入れる」という方法で別の所有者は動作しました。ただし、すべての機能が動くとは限らないとの注意があります。',
        nl: 'Canon heeft geen Windows 11-driver voor de uit productie genomen LiDE 210, maar de tip van een expert in de Canon-community – de Windows 10-scannerdriver Ver.17.0.5 installeren – werkte bij een andere eigenaar, met de waarschuwing dat misschien niet elke functie werkt.',
        pt: 'A Canon não tem driver de Windows 11 para o LiDE 210 descontinuado, mas a dica de um especialista da comunidade Canon — instalar o driver de scanner do Windows 10 Ver.17.0.5 — funcionou para outro dono, com o aviso de que talvez nem todas as funções funcionem.',
        tr: 'Canon desteği biten LiDE 210 için Windows 11 sürücüsü sunmuyor, ancak Canon topluluğundaki bir uzmanın önerisi – Windows 10 tarayıcı sürücüsü Ver.17.0.5\'i kurmak – başka bir kullanıcıda işe yaradı; yine de her özelliğin çalışmayabileceği uyarısı yapıldı.',
      },
      steps: {
        en: ["On Canon's LiDE 210 support page, change the operating system to Windows 10.", 'Download and install "LiDE 210 Scanner Driver Ver.17.0.5".', 'Reinstall Canon\'s scanning software afterwards if it was already installed, then test a scan.'],
        de: ['Stelle auf Canons Support-Seite des LiDE 210 das Betriebssystem auf Windows 10 um.', 'Lade „LiDE 210 Scanner Driver Ver.17.0.5“ herunter und installiere ihn.', 'Installiere danach Canons Scan-Software neu, falls sie schon installiert war, und teste einen Scan.'],
        fr: ["Sur la page d'assistance Canon du LiDE 210, choisissez Windows 10 comme système d'exploitation.", 'Téléchargez et installez « LiDE 210 Scanner Driver Ver.17.0.5 ».', "Réinstallez ensuite le logiciel de numérisation de Canon s'il était déjà installé, puis testez une numérisation."],
        es: ['En la página de soporte de Canon del LiDE 210, cambia el sistema operativo a Windows 10.', 'Descarga e instala «LiDE 210 Scanner Driver Ver.17.0.5».', 'Después reinstala el software de escaneo de Canon si ya estaba instalado y prueba un escaneo.'],
        it: ['Nella pagina di supporto Canon del LiDE 210 imposta il sistema operativo su Windows 10.', 'Scarica e installa «LiDE 210 Scanner Driver Ver.17.0.5».', 'Poi reinstalla il software di scansione Canon se era già installato e prova una scansione.'],
        ja: ['Canon の LiDE 210 サポートページで OS を Windows 10 に変更します。', '「LiDE 210 Scanner Driver Ver.17.0.5」をダウンロードしてインストールします。', 'Canon のスキャンソフトがすでに入っている場合は入れ直してから、スキャンを試します。'],
        nl: ['Zet op Canons supportpagina van de LiDE 210 het besturingssysteem op Windows 10.', 'Download en installeer "LiDE 210 Scanner Driver Ver.17.0.5".', 'Installeer daarna Canons scansoftware opnieuw als die al geïnstalleerd was en test een scan.'],
        pt: ['Na página de suporte da Canon do LiDE 210, mude o sistema operacional para Windows 10.', 'Baixe e instale o "LiDE 210 Scanner Driver Ver.17.0.5".', 'Depois reinstale o software de digitalização da Canon se ele já estava instalado e teste uma digitalização.'],
        tr: ['Canon\'un LiDE 210 destek sayfasında işletim sistemini Windows 10 olarak değiştir.', '"LiDE 210 Scanner Driver Ver.17.0.5" sürücüsünü indirip kur.', 'Canon\'un tarama yazılımı zaten kuruluysa ardından yeniden kur ve bir tarama dene.'],
      },
      source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Scanners/canoscan-lide-210-and-Windows-11-does-not-see-scanner/td-p/431484' },
      reported: '2023-08',
    },
  ],
  'hp-laserjet-pro-p1102w': [
    {
      system: 'macos', status: 'partial',
      summary: {
        en: 'HP has no driver for the P1102w on macOS Sequoia; one owner prints through AirPrint but without two-sided printing, while others could not get the Mac to find the printer over USB or the network.',
        de: 'HP hat für den P1102w keinen Treiber für macOS Sequoia; ein Besitzer druckt über AirPrint, aber ohne Duplexdruck, während andere den Drucker weder per USB noch im Netzwerk vom Mac finden ließen.',
        fr: "HP n'a pas de pilote pour la P1102w sous macOS Sequoia ; un propriétaire imprime via AirPrint mais sans recto verso, tandis que d'autres n'ont pas réussi à faire détecter l'imprimante par le Mac en USB ou en réseau.",
        es: 'HP no tiene controlador para la P1102w en macOS Sequoia; un usuario imprime mediante AirPrint pero sin doble cara, mientras que otros no lograron que el Mac encontrara la impresora por USB ni por red.',
        it: "HP non ha un driver per la P1102w su macOS Sequoia; un proprietario stampa tramite AirPrint ma senza fronte/retro, mentre altri non sono riusciti a far trovare la stampante al Mac né via USB né in rete.",
        ja: 'HP は macOS Sequoia 向けの P1102w ドライバーを提供していません。ある所有者は AirPrint で印刷できています（両面印刷は不可）が、ほかのユーザーは USB でもネットワークでも Mac にプリンターを認識させられませんでした。',
        nl: 'HP heeft geen driver voor de P1102w op macOS Sequoia; een eigenaar print via AirPrint maar zonder dubbelzijdig afdrukken, terwijl anderen de printer via USB of netwerk niet door de Mac gevonden kregen.',
        pt: 'A HP não tem driver para a P1102w no macOS Sequoia; um dono imprime via AirPrint, mas sem frente e verso, enquanto outros não conseguiram fazer o Mac encontrar a impressora por USB nem pela rede.',
        tr: 'HP\'nin macOS Sequoia için P1102w sürücüsü yok; bir sahibi AirPrint ile yazdırabiliyor ama çift taraflı baskı olmadan, diğerleri ise yazıcıyı Mac\'e ne USB ne de ağ üzerinden buldurabildi.',
      },
      source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/p1102w-no-drivers-for-macOS-Sequoia/m-p/9210949' },
      reported: '2024-10',
    },
  ],
};
