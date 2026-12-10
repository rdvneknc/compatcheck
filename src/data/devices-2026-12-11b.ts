// Run 2026-12-11b: more Windows 11 / macOS reports (Canon, Epson, Brother, HP). Sources in CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';

const AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const FILM: Localized<string> = { en: 'Photo & film scanner', de: 'Foto- und Filmscanner', fr: 'Scanner photo et film', es: 'Escáner de fotos y negativos', it: 'Scanner per foto e pellicole', ja: 'フォト・フィルムスキャナー', nl: 'Foto- en filmscanner', pt: 'Scanner de fotos e filmes', tr: 'Fotoğraf ve film tarayıcı' };
const DOC: Localized<string> = { en: 'Document scanner', de: 'Dokumentenscanner', fr: 'Scanner de documents', es: 'Escáner de documentos', it: 'Scanner per documenti', ja: 'ドキュメントスキャナー', nl: 'Documentscanner', pt: 'Scanner de documentos', tr: 'Belge tarayıcı' };

/** Steps shared by reports whose fix is Microsoft's Windows Scan app. */
const windowsScanSteps: Localized<string[]> = {
  en: ['Install the free Windows Scan app ("Scan") from the Microsoft Store.', 'Open it, pick the scanner from the list and start the scan.'],
  de: ['Installiere die kostenlose App „Windows-Scan“ („Scan“) aus dem Microsoft Store.', 'Öffne sie, wähle den Scanner aus der Liste und starte den Scan.'],
  fr: ["Installez l'application gratuite Windows Scan (« Scan ») depuis le Microsoft Store.", 'Ouvrez-la, choisissez le scanner dans la liste et lancez la numérisation.'],
  es: ['Instala la app gratuita Escáner de Windows («Scan») desde Microsoft Store.', 'Ábrela, elige el escáner en la lista e inicia el escaneo.'],
  it: ["Installa l'app gratuita Scanner di Windows («Scan») dal Microsoft Store.", 'Aprila, scegli lo scanner dall\'elenco e avvia la scansione.'],
  ja: ['Microsoft Store から無料の「Windows スキャン」（Scan）アプリをインストールします。', 'アプリを開き、一覧からスキャナーを選んでスキャンを開始します。'],
  nl: ['Installeer de gratis app Windows Scan ("Scan") uit de Microsoft Store.', 'Open hem, kies de scanner in de lijst en start het scannen.'],
  pt: ['Instale o app gratuito Windows Scan ("Scan") pela Microsoft Store.', 'Abra-o, escolha o scanner na lista e inicie a digitalização.'],
  tr: ['Microsoft Store\'dan ücretsiz Windows Tarayıcı ("Scan") uygulamasını kur.', 'Uygulamayı aç, listeden tarayıcıyı seç ve taramayı başlat.'],
};

const WIN_SCAN_THREAD = 'https://learn.microsoft.com/en-us/answers/a/7729941';

export const run20261211b: Device[] = [
  {
    slug: 'canon-imageclass-d420', type: 'printers', brand: 'Canon', model: 'imageCLASS D420', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Canon's Windows 10 driver works on Windows 11, but users only got it printing after installing with the printer switched off and choosing the USB port instead of LPT1.",
          de: 'Canons Windows-10-Treiber funktioniert unter Windows 11, Nutzer bekamen den Drucker aber erst zum Laufen, als sie bei ausgeschaltetem Drucker installierten und statt LPT1 den USB-Anschluss wählten.',
          fr: "Le pilote Windows 10 de Canon fonctionne sous Windows 11, mais les utilisateurs n'ont pu imprimer qu'en l'installant imprimante éteinte et en choisissant le port USB au lieu de LPT1.",
          es: 'El controlador de Windows 10 de Canon funciona en Windows 11, pero los usuarios solo lograron imprimir instalándolo con la impresora apagada y eligiendo el puerto USB en lugar de LPT1.',
          it: 'Il driver Canon per Windows 10 funziona su Windows 11, ma gli utenti sono riusciti a stampare solo installandolo a stampante spenta e scegliendo la porta USB invece di LPT1.',
          ja: 'Canon の Windows 10 用ドライバーは Windows 11 でも動きますが、プリンターの電源を切った状態でインストールし、LPT1 ではなく USB ポートを選んで初めて印刷できたという報告です。',
          nl: 'Canons Windows 10-driver werkt op Windows 11, maar gebruikers kregen de printer pas werkend door te installeren met de printer uit en de USB-poort te kiezen in plaats van LPT1.',
          pt: 'O driver de Windows 10 da Canon funciona no Windows 11, mas os usuários só conseguiram imprimir instalando com a impressora desligada e escolhendo a porta USB em vez de LPT1.',
          tr: 'Canon\'un Windows 10 sürücüsü Windows 11\'de çalışıyor; ancak kullanıcılar yazdırmayı ancak yazıcı kapalıyken kurup LPT1 yerine USB bağlantı noktasını seçerek başarabildi.',
        },
        steps: {
          en: ["Download the Windows 10 driver for the imageCLASS D420 from Canon's support site.", 'Unplug the printer and switch it off, then run setup.exe.', 'When asked for the port, choose USB (it creates a port named USB001), not LPT1, and connect the printer when prompted.'],
          de: ['Lade den Windows-10-Treiber für den imageCLASS D420 von Canons Support-Website herunter.', 'Ziehe das Kabel des Druckers ab, schalte ihn aus und starte dann setup.exe.', 'Wähle bei der Frage nach dem Anschluss USB (es entsteht ein Port namens USB001), nicht LPT1, und schließe den Drucker an, wenn du dazu aufgefordert wirst.'],
          fr: ["Téléchargez le pilote Windows 10 de l'imageCLASS D420 sur le site d'assistance de Canon.", "Débranchez l'imprimante et éteignez-la, puis lancez setup.exe.", "Quand le port est demandé, choisissez USB (un port USB001 est créé) et non LPT1, puis branchez l'imprimante à l'invite."],
          es: ['Descarga el controlador de Windows 10 de la imageCLASS D420 desde el sitio de soporte de Canon.', 'Desconecta la impresora y apágala; luego ejecuta setup.exe.', 'Cuando pida el puerto, elige USB (se crea un puerto llamado USB001), no LPT1, y conecta la impresora cuando se indique.'],
          it: ['Scarica il driver per Windows 10 della imageCLASS D420 dal sito di supporto Canon.', 'Scollega la stampante e spegnila, poi esegui setup.exe.', 'Quando viene chiesta la porta, scegli USB (viene creata una porta USB001), non LPT1, e collega la stampante quando richiesto.'],
          ja: ['Canon のサポートサイトから imageCLASS D420 の Windows 10 用ドライバーをダウンロードします。', 'プリンターのケーブルを抜いて電源を切り、setup.exe を実行します。', 'ポートを聞かれたら LPT1 ではなく USB（USB001 というポートが作られます）を選び、指示が出たらプリンターを接続します。'],
          nl: ['Download de Windows 10-driver voor de imageCLASS D420 van de supportsite van Canon.', 'Koppel de printer los, zet hem uit en start dan setup.exe.', 'Kies bij de poortvraag USB (er wordt een poort USB001 aangemaakt), niet LPT1, en sluit de printer aan wanneer daarom wordt gevraagd.'],
          pt: ['Baixe o driver de Windows 10 da imageCLASS D420 no site de suporte da Canon.', 'Desconecte a impressora e desligue-a; depois execute o setup.exe.', 'Quando a porta for pedida, escolha USB (é criada uma porta chamada USB001), não LPT1, e conecte a impressora quando solicitado.'],
          tr: ['Canon destek sitesinden imageCLASS D420 için Windows 10 sürücüsünü indir.', 'Yazıcının kablosunu çıkar, kapat ve ardından setup.exe\'yi çalıştır.', 'Bağlantı noktası sorulduğunda LPT1 yerine USB\'yi seç (USB001 adlı bir bağlantı noktası oluşur) ve istendiğinde yazıcıyı bağla.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Office-Printers/imageCLASS-D420-windows-11-driver/m-p/364917' },
      },
    ],
  },
  {
    slug: 'canon-pixma-mg3620', type: 'printers', brand: 'Canon', model: 'PIXMA MG3620', kind: AIO,
    reports: [
      {
        system: 'macos', status: 'works',
        summary: {
          en: 'Canon states the MG3620 is compatible with macOS 15 Sequoia and lists drivers for it on the support page; for Wi-Fi it must be on a 2.4 GHz network with WPA2.',
          de: 'Laut Canon ist der MG3620 mit macOS 15 Sequoia kompatibel, die Treiber stehen auf der Support-Seite; per WLAN muss er in einem 2,4-GHz-Netz mit WPA2 laufen.',
          fr: "Selon Canon, la MG3620 est compatible avec macOS 15 Sequoia et ses pilotes figurent sur la page d'assistance ; en Wi-Fi, elle doit être sur un réseau 2,4 GHz en WPA2.",
          es: 'Canon indica que la MG3620 es compatible con macOS 15 Sequoia y ofrece sus controladores en la página de soporte; por Wi-Fi debe usar una red de 2,4 GHz con WPA2.',
          it: 'Secondo Canon la MG3620 è compatibile con macOS 15 Sequoia e i driver sono sulla pagina di supporto; in Wi-Fi deve stare su una rete a 2,4 GHz con WPA2.',
          ja: 'Canon によると MG3620 は macOS 15 Sequoia に対応しており、サポートページにドライバーがあります。Wi-Fi では WPA2 の 2.4GHz ネットワークに接続する必要があります。',
          nl: 'Volgens Canon is de MG3620 compatibel met macOS 15 Sequoia en staan de drivers op de supportpagina; via wifi moet hij op een 2,4GHz-netwerk met WPA2.',
          pt: 'Segundo a Canon, a MG3620 é compatível com o macOS 15 Sequoia e os drivers estão na página de suporte; no Wi-Fi ela precisa de uma rede de 2,4 GHz com WPA2.',
          tr: 'Canon\'a göre MG3620 macOS 15 Sequoia ile uyumlu ve sürücüleri destek sayfasında; Wi-Fi\'de WPA2 kullanan 2,4 GHz bir ağa bağlanması gerekiyor.',
        },
        steps: {
          en: ["On Canon's MG3620 support page, choose Mac › macOS Sequoia v15 and install the software listed there.", 'For a wireless connection, use a 2.4 GHz Wi-Fi network secured with WPA2 (the printer does not support 5 GHz or WPA3) and follow the Wi-Fi Cableless Setup steps.'],
          de: ['Wähle auf Canons Support-Seite des MG3620 Mac › macOS Sequoia v15 und installiere die dort aufgeführte Software.', 'Für WLAN ein 2,4-GHz-Netz mit WPA2 verwenden (5 GHz und WPA3 werden nicht unterstützt) und den Schritten der kabellosen WLAN-Einrichtung folgen.'],
          fr: ["Sur la page d'assistance Canon de la MG3620, choisissez Mac › macOS Sequoia v15 et installez les logiciels indiqués.", "Pour le sans-fil, utilisez un réseau Wi-Fi 2,4 GHz en WPA2 (ni 5 GHz ni WPA3 ne sont pris en charge) et suivez la configuration Wi-Fi sans câble."],
          es: ['En la página de soporte de Canon de la MG3620, elige Mac › macOS Sequoia v15 e instala el software que aparece.', 'Para conexión inalámbrica, usa una red Wi-Fi de 2,4 GHz con WPA2 (no admite 5 GHz ni WPA3) y sigue los pasos de configuración Wi-Fi sin cable.'],
          it: ['Nella pagina di supporto Canon della MG3620 scegli Mac › macOS Sequoia v15 e installa il software indicato.', 'Per il wireless usa una rete Wi-Fi a 2,4 GHz con WPA2 (5 GHz e WPA3 non sono supportati) e segui la configurazione Wi-Fi senza cavo.'],
          ja: ['Canon の MG3620 サポートページで Mac › macOS Sequoia v15 を選び、表示されるソフトウェアをインストールします。', '無線接続では WPA2 の 2.4GHz Wi-Fi を使い（5GHz と WPA3 には非対応）、ケーブルレスセットアップの手順に従います。'],
          nl: ['Kies op Canons supportpagina van de MG3620 Mac › macOS Sequoia v15 en installeer de vermelde software.', 'Gebruik voor draadloos een 2,4GHz-wifinetwerk met WPA2 (5 GHz en WPA3 worden niet ondersteund) en volg de stappen voor kabelloze wifi-installatie.'],
          pt: ['Na página de suporte da Canon da MG3620, escolha Mac › macOS Sequoia v15 e instale o software indicado.', 'Para conexão sem fio, use uma rede Wi-Fi de 2,4 GHz com WPA2 (5 GHz e WPA3 não são suportados) e siga a configuração Wi-Fi sem cabo.'],
          tr: ['Canon\'un MG3620 destek sayfasında Mac › macOS Sequoia v15\'i seç ve listelenen yazılımı kur.', 'Kablosuz bağlantı için WPA2 kullanan 2,4 GHz bir Wi-Fi ağı kullan (5 GHz ve WPA3 desteklenmiyor) ve kablosuz Wi-Fi kurulum adımlarını izle.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/PIXMA-MG3620-no-software-for-MacOS-Sequoia-15-1/m-p/540138' },
        reported: '2025-02',
      },
    ],
  },
  {
    slug: 'brother-mfc-j985dw', type: 'printers', brand: 'Brother', model: 'MFC-J985DW', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Scanning failed on a new Windows 11 laptop until the printer was added a second time and Brother's optional imaging driver was installed from Windows Update; it helped some users but not all.",
          de: 'Scannen schlug auf einem neuen Windows-11-Laptop fehl, bis der Drucker ein zweites Mal hinzugefügt und Brothers optionaler Bildtreiber über Windows Update installiert wurde; das half manchen Nutzern, aber nicht allen.',
          fr: "La numérisation échouait sur un nouveau portable Windows 11 jusqu'à ce que l'imprimante soit ajoutée une seconde fois et que le pilote d'imagerie optionnel de Brother soit installé via Windows Update ; cela a aidé certains utilisateurs, pas tous.",
          es: 'El escaneo fallaba en un portátil nuevo con Windows 11 hasta que se añadió la impresora por segunda vez y se instaló el controlador de imagen opcional de Brother desde Windows Update; ayudó a algunos usuarios, no a todos.',
          it: 'La scansione non funzionava su un nuovo portatile Windows 11 finché la stampante non è stata aggiunta una seconda volta e non è stato installato da Windows Update il driver di imaging opzionale di Brother; ha aiutato alcuni utenti, non tutti.',
          ja: '新しい Windows 11 ノートでスキャンできませんでしたが、プリンターをもう一度追加し、Windows Update からオプションの Brother イメージドライバーを入れると解決しました。ただし全員に効いたわけではありません。',
          nl: 'Scannen mislukte op een nieuwe Windows 11-laptop totdat de printer een tweede keer werd toegevoegd en Brothers optionele beelddriver via Windows Update werd geïnstalleerd; dat hielp sommige gebruikers, niet iedereen.',
          pt: 'A digitalização falhava em um notebook novo com Windows 11 até a impressora ser adicionada uma segunda vez e o driver de imagem opcional da Brother ser instalado pelo Windows Update; ajudou alguns usuários, não todos.',
          tr: 'Yeni bir Windows 11 dizüstünde tarama, yazıcı ikinci kez eklenip Brother\'ın isteğe bağlı görüntü sürücüsü Windows Update\'ten kurulana kadar çalışmadı; bu bazı kullanıcılara yardımcı oldu ama herkese değil.',
        },
        steps: {
          en: ["Install Brother's full software package for the MFC-J985DW first.", 'In Settings › Bluetooth & devices › Printers & scanners, click Add device so Windows adds a second entry ("Copy 1") for the printer.', 'Go to Settings › Windows Update › Advanced options › Optional updates › Driver updates, install "Brother - Image", then restart the PC and the printer.'],
          de: ['Installiere zuerst Brothers vollständiges Softwarepaket für den MFC-J985DW.', 'Klicke unter Einstellungen › Bluetooth und Geräte › Drucker und Scanner auf „Gerät hinzufügen“, damit Windows einen zweiten Eintrag („Kopie 1“) anlegt.', 'Installiere unter Einstellungen › Windows Update › Erweiterte Optionen › Optionale Updates › Treiberupdates „Brother - Image“ und starte PC und Drucker neu.'],
          fr: ["Installez d'abord le pack logiciel complet de Brother pour le MFC-J985DW.", "Dans Paramètres › Bluetooth et appareils › Imprimantes et scanners, cliquez sur Ajouter un appareil pour que Windows crée une seconde entrée (« Copie 1 »).", 'Allez dans Paramètres › Windows Update › Options avancées › Mises à jour facultatives › Mises à jour de pilotes, installez « Brother - Image », puis redémarrez le PC et l\'imprimante.'],
          es: ['Instala primero el paquete completo de software de Brother para la MFC-J985DW.', 'En Configuración › Bluetooth y dispositivos › Impresoras y escáneres, haz clic en Agregar dispositivo para que Windows cree una segunda entrada («Copia 1»).', 'Ve a Configuración › Windows Update › Opciones avanzadas › Actualizaciones opcionales › Actualizaciones de controladores, instala «Brother - Image» y reinicia el PC y la impresora.'],
          it: ['Installa prima il pacchetto software completo di Brother per la MFC-J985DW.', 'In Impostazioni › Bluetooth e dispositivi › Stampanti e scanner, fai clic su Aggiungi dispositivo perché Windows crei una seconda voce («Copia 1»).', 'Vai in Impostazioni › Windows Update › Opzioni avanzate › Aggiornamenti facoltativi › Aggiornamenti driver, installa «Brother - Image» e riavvia PC e stampante.'],
          ja: ['まず MFC-J985DW 用の Brother フルソフトウェアパッケージをインストールします。', '設定 › Bluetooth とデバイス › プリンターとスキャナー で「デバイスの追加」をクリックし、プリンターの2つ目の項目（「コピー 1」）を作らせます。', '設定 › Windows Update › 詳細オプション › オプションの更新プログラム › ドライバー更新プログラム で「Brother - Image」をインストールし、PC とプリンターを再起動します。'],
          nl: ['Installeer eerst Brothers volledige softwarepakket voor de MFC-J985DW.', 'Klik in Instellingen › Bluetooth en apparaten › Printers en scanners op Apparaat toevoegen zodat Windows een tweede vermelding ("Kopie 1") maakt.', 'Ga naar Instellingen › Windows Update › Geavanceerde opties › Optionele updates › Stuurprogramma-updates, installeer "Brother - Image" en start pc en printer opnieuw op.'],
          pt: ['Instale primeiro o pacote completo de software da Brother para a MFC-J985DW.', 'Em Configurações › Bluetooth e dispositivos › Impressoras e scanners, clique em Adicionar dispositivo para o Windows criar uma segunda entrada ("Cópia 1").', 'Vá em Configurações › Windows Update › Opções avançadas › Atualizações opcionais › Atualizações de driver, instale "Brother - Image" e reinicie o PC e a impressora.'],
          tr: ['Önce MFC-J985DW için Brother\'ın tam yazılım paketini kur.', 'Ayarlar › Bluetooth ve cihazlar › Yazıcılar ve tarayıcılar\'da "Cihaz ekle"ye tıkla; Windows yazıcı için ikinci bir giriş ("Kopya 1") oluşturur.', 'Ayarlar › Windows Update › Gelişmiş seçenekler › İsteğe bağlı güncelleştirmeler › Sürücü güncelleştirmeleri\'nden "Brother - Image"i kur, ardından bilgisayarı ve yazıcıyı yeniden başlat.'],
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/8071349' },
        reported: '2024-12',
      },
    ],
  },
  {
    slug: 'epson-perfection-v600-photo', type: 'scanners', brand: 'Epson', model: 'Perfection V600 Photo', kind: FILM,
    reports: [
      {
        system: 'windows-11', status: 'partial',
        summary: {
          en: "When Epson's software stopped working after Windows 11 updates, a V600 owner could still scan documents and photos with Microsoft's Windows Scan app, but not slides or negatives.",
          de: 'Als Epsons Software nach Windows-11-Updates nicht mehr lief, konnte ein V600-Besitzer mit Microsofts App „Windows-Scan“ weiterhin Dokumente und Fotos scannen, aber keine Dias oder Negative.',
          fr: "Quand le logiciel Epson a cessé de fonctionner après des mises à jour de Windows 11, un possesseur de V600 pouvait encore numériser documents et photos avec l'app Windows Scan de Microsoft, mais pas les diapositives ni les négatifs.",
          es: 'Cuando el software de Epson dejó de funcionar tras actualizaciones de Windows 11, un usuario del V600 aún podía escanear documentos y fotos con la app Escáner de Windows de Microsoft, pero no diapositivas ni negativos.',
          it: "Quando il software Epson ha smesso di funzionare dopo gli aggiornamenti di Windows 11, un utente del V600 poteva ancora scansionare documenti e foto con l'app Scanner di Windows di Microsoft, ma non diapositive o negativi.",
          ja: 'Windows 11 の更新後に Epson のソフトが動かなくなった際、V600 のユーザーは Microsoft の「Windows スキャン」アプリで文書や写真はスキャンできましたが、スライドやネガはできませんでした。',
          nl: 'Toen Epsons software na Windows 11-updates niet meer werkte, kon een V600-bezitter met Microsofts app Windows Scan nog documenten en foto\'s scannen, maar geen dia\'s of negatieven.',
          pt: 'Quando o software da Epson parou de funcionar após atualizações do Windows 11, um dono do V600 ainda conseguia digitalizar documentos e fotos com o app Windows Scan da Microsoft, mas não slides ou negativos.',
          tr: 'Epson yazılımı Windows 11 güncellemelerinden sonra çalışmayı bırakınca, bir V600 sahibi Microsoft\'un Windows Tarayıcı uygulamasıyla belge ve fotoğraf tarayabildi, ancak slayt ve negatif tarayamadı.',
        },
        steps: windowsScanSteps,
        source: { label: 'Microsoft Q&A', url: WIN_SCAN_THREAD },
        reported: '2024-08',
      },
    ],
  },
  {
    slug: 'epson-perfection-v300-photo', type: 'scanners', brand: 'Epson', model: 'Perfection V300 Photo', kind: FILM,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Epson Scan's Professional mode still scans film and slides on Windows 11, but one user found the Preview and Scan buttons hidden until they clicked the grey area above the Help, Configuration and Close buttons.",
          de: 'Der Profimodus von Epson Scan scannt unter Windows 11 weiterhin Filme und Dias, ein Nutzer fand die Schaltflächen „Vorschau“ und „Scannen“ aber erst, nachdem er auf die graue Fläche über „Hilfe“, „Konfiguration“ und „Schließen“ geklickt hatte.',
          fr: "Le mode Professionnel d'Epson Scan numérise toujours films et diapositives sous Windows 11, mais un utilisateur ne voyait les boutons Aperçu et Numériser qu'après avoir cliqué sur la zone grise au-dessus des boutons Aide, Configuration et Fermer.",
          es: 'El modo Profesional de Epson Scan sigue escaneando película y diapositivas en Windows 11, pero un usuario no veía los botones Previsualizar y Escanear hasta hacer clic en la zona gris sobre Ayuda, Configuración y Cerrar.',
          it: 'La modalità Professionale di Epson Scan scansiona ancora pellicole e diapositive su Windows 11, ma un utente vedeva i pulsanti Anteprima e Acquisisci solo dopo aver cliccato l\'area grigia sopra Aiuto, Configurazione e Chiudi.',
          ja: 'Windows 11 でも Epson Scan のプロフェッショナルモードでフィルムやスライドをスキャンできますが、あるユーザーは「ヘルプ」「環境設定」「閉じる」ボタンの上の灰色の部分をクリックするまで「プレビュー」と「スキャン」ボタンが表示されませんでした。',
          nl: 'De professionele modus van Epson Scan scant op Windows 11 nog steeds film en dia\'s, maar een gebruiker zag de knoppen Voorbeeld en Scannen pas na een klik op het grijze vlak boven Help, Configuratie en Sluiten.',
          pt: 'O modo Profissional do Epson Scan ainda digitaliza filmes e slides no Windows 11, mas um usuário só viu os botões Visualizar e Digitalizar depois de clicar na área cinza acima de Ajuda, Configuração e Fechar.',
          tr: 'Epson Scan\'in Profesyonel modu Windows 11\'de film ve slayt taramaya devam ediyor; ancak bir kullanıcı Önizleme ve Tara düğmelerini, Yardım, Yapılandırma ve Kapat düğmelerinin üstündeki gri alana tıklayana kadar göremedi.',
        },
        steps: {
          en: ['Open Epson Scan and switch to Professional mode.', 'If the Preview and Scan buttons are missing, click the grey area just above the Help, Configuration and Close buttons. Another user found that pressing Alt also reveals hidden controls.'],
          de: ['Öffne Epson Scan und wechsle in den Profimodus.', 'Fehlen „Vorschau“ und „Scannen“, klicke auf die graue Fläche direkt über „Hilfe“, „Konfiguration“ und „Schließen“. Ein anderer Nutzer stellte fest, dass auch die Alt-Taste ausgeblendete Elemente zeigt.'],
          fr: ['Ouvrez Epson Scan et passez en mode Professionnel.', "Si les boutons Aperçu et Numériser manquent, cliquez sur la zone grise juste au-dessus des boutons Aide, Configuration et Fermer. Un autre utilisateur a constaté que la touche Alt affiche aussi les commandes masquées."],
          es: ['Abre Epson Scan y cambia al modo Profesional.', 'Si faltan los botones Previsualizar y Escanear, haz clic en la zona gris justo encima de Ayuda, Configuración y Cerrar. Otro usuario vio que pulsar Alt también muestra los controles ocultos.'],
          it: ['Apri Epson Scan e passa alla modalità Professionale.', "Se mancano i pulsanti Anteprima e Acquisisci, clicca sull'area grigia subito sopra Aiuto, Configurazione e Chiudi. Un altro utente ha notato che anche il tasto Alt mostra i comandi nascosti."],
          ja: ['Epson Scan を開き、プロフェッショナルモードに切り替えます。', '「プレビュー」と「スキャン」ボタンがない場合は、「ヘルプ」「環境設定」「閉じる」ボタンのすぐ上の灰色の部分をクリックします。Alt キーを押すと隠れた操作部が表示されたという別のユーザーもいます。'],
          nl: ['Open Epson Scan en schakel naar de professionele modus.', 'Ontbreken Voorbeeld en Scannen, klik dan op het grijze vlak net boven Help, Configuratie en Sluiten. Een andere gebruiker merkte dat ook de Alt-toets verborgen knoppen toont.'],
          pt: ['Abra o Epson Scan e mude para o modo Profissional.', 'Se os botões Visualizar e Digitalizar não aparecerem, clique na área cinza logo acima de Ajuda, Configuração e Fechar. Outro usuário notou que a tecla Alt também mostra os controles ocultos.'],
          tr: ['Epson Scan\'i aç ve Profesyonel moda geç.', 'Önizleme ve Tara düğmeleri yoksa Yardım, Yapılandırma ve Kapat düğmelerinin hemen üstündeki gri alana tıkla. Başka bir kullanıcı Alt tuşuna basınca gizli denetimlerin de göründüğünü fark etti.'],
        },
        source: { label: 'Microsoft Q&A', url: WIN_SCAN_THREAD },
        reported: '2024-10',
      },
    ],
  },
  {
    slug: 'epson-workforce-ds-510', type: 'scanners', brand: 'Epson', model: 'WorkForce DS-510', kind: DOC,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "After Windows 11 updates the owner's Epson software stopped working with this scanner, but Microsoft's free Windows Scan app still finds it and scans.",
          de: 'Nach Windows-11-Updates funktionierte die Epson-Software des Besitzers nicht mehr mit dem Scanner, Microsofts kostenlose App „Windows-Scan“ findet ihn aber weiterhin und scannt.',
          fr: "Après des mises à jour de Windows 11, le logiciel Epson du propriétaire ne fonctionnait plus avec ce scanner, mais l'app gratuite Windows Scan de Microsoft le détecte toujours et numérise.",
          es: 'Tras actualizaciones de Windows 11, el software de Epson del propietario dejó de funcionar con este escáner, pero la app gratuita Escáner de Windows de Microsoft sigue detectándolo y escaneando.',
          it: "Dopo gli aggiornamenti di Windows 11 il software Epson del proprietario non funzionava più con questo scanner, ma l'app gratuita Scanner di Windows di Microsoft lo rileva ancora e scansiona.",
          ja: 'Windows 11 の更新後、所有者の Epson ソフトはこのスキャナーで動かなくなりましたが、Microsoft の無料アプリ「Windows スキャン」では引き続き認識してスキャンできます。',
          nl: 'Na Windows 11-updates werkte de Epson-software van de eigenaar niet meer met deze scanner, maar Microsofts gratis app Windows Scan vindt hem nog en scant.',
          pt: 'Após atualizações do Windows 11, o software da Epson do dono parou de funcionar com este scanner, mas o app gratuito Windows Scan da Microsoft ainda o encontra e digitaliza.',
          tr: 'Windows 11 güncellemelerinden sonra sahibinin Epson yazılımı bu tarayıcıyla çalışmaz oldu, ancak Microsoft\'un ücretsiz Windows Tarayıcı uygulaması onu hâlâ bulup tarıyor.',
        },
        steps: windowsScanSteps,
        source: { label: 'Microsoft Q&A', url: WIN_SCAN_THREAD },
        reported: '2024-07',
      },
    ],
  },
];

/** Reports for devices already on the site. */
export const run20261211bExtra: Record<string, Report[]> = {
  'canon-canoscan-9000f-mark-ii': [
    {
      system: 'macos', status: 'workaround',
      summary: {
        en: "Canon lists the scanner as not compatible with macOS Sonoma and Sequoia, but a user got it working in Image Capture on Sequoia 15.2 with Canon's ICA driver and a direct USB connection.",
        de: 'Canon führt den Scanner als nicht kompatibel mit macOS Sonoma und Sequoia, ein Nutzer brachte ihn aber unter Sequoia 15.2 mit Canons ICA-Treiber und direkter USB-Verbindung in „Digitale Bilder“ zum Laufen.',
        fr: "Canon indique ce scanner comme incompatible avec macOS Sonoma et Sequoia, mais un utilisateur l'a fait fonctionner dans Transfert d'images sous Sequoia 15.2 avec le pilote ICA de Canon et une connexion USB directe.",
        es: 'Canon indica que el escáner no es compatible con macOS Sonoma ni Sequoia, pero un usuario lo hizo funcionar en Captura de Imagen en Sequoia 15.2 con el controlador ICA de Canon y conexión USB directa.',
        it: 'Canon indica lo scanner come non compatibile con macOS Sonoma e Sequoia, ma un utente lo ha fatto funzionare in Acquisizione Immagine su Sequoia 15.2 con il driver ICA di Canon e un collegamento USB diretto.',
        ja: 'Canon はこのスキャナーを macOS Sonoma・Sequoia 非対応としていますが、あるユーザーは Canon の ICA ドライバーと USB の直接接続で、Sequoia 15.2 の「イメージキャプチャ」で使えるようにしました。',
        nl: 'Canon vermeldt de scanner als niet compatibel met macOS Sonoma en Sequoia, maar een gebruiker kreeg hem werkend in Digitale foto\'s op Sequoia 15.2 met Canons ICA-driver en een directe USB-verbinding.',
        pt: 'A Canon lista o scanner como incompatível com o macOS Sonoma e Sequoia, mas um usuário o fez funcionar na Captura de Imagem no Sequoia 15.2 com o driver ICA da Canon e conexão USB direta.',
        tr: 'Canon tarayıcıyı macOS Sonoma ve Sequoia ile uyumsuz olarak listeliyor; ancak bir kullanıcı Canon\'un ICA sürücüsü ve doğrudan USB bağlantısıyla onu Sequoia 15.2\'de Görüntü Yakalama\'da çalıştırdı.',
      },
      steps: {
        en: ["Download and install Canon's ICA Driver ver. 5.0.1 (Mac) for this scanner from Canon's support site (the user took it from Canon Asia).", 'Plug the scanner straight into a USB port on the Mac (an Apple USB-C to USB adapter is fine). Hubs, docks and monitor ports did not work.', "Open Image Capture; the scanner should appear there."],
        de: ['Lade Canons ICA Driver Ver. 5.0.1 (Mac) für diesen Scanner von Canons Support-Website herunter und installiere ihn (der Nutzer nahm ihn von Canon Asia).', 'Schließe den Scanner direkt an einen USB-Anschluss des Mac an (ein Apple-Adapter USB-C auf USB geht). Hubs, Docks und Monitoranschlüsse funktionierten nicht.', 'Öffne „Digitale Bilder“; der Scanner sollte dort erscheinen.'],
        fr: ["Téléchargez et installez le pilote ICA Driver ver. 5.0.1 (Mac) de Canon pour ce scanner sur le site d'assistance Canon (l'utilisateur l'a pris sur Canon Asia).", "Branchez le scanner directement sur un port USB du Mac (un adaptateur Apple USB-C vers USB convient). Hubs, stations d'accueil et ports d'écran n'ont pas fonctionné.", "Ouvrez Transfert d'images ; le scanner devrait y apparaître."],
        es: ['Descarga e instala el ICA Driver ver. 5.0.1 (Mac) de Canon para este escáner desde el sitio de soporte de Canon (el usuario lo obtuvo de Canon Asia).', 'Conecta el escáner directamente a un puerto USB del Mac (sirve un adaptador de Apple de USB-C a USB). Hubs, docks y puertos de monitor no funcionaron.', 'Abre Captura de Imagen; el escáner debería aparecer allí.'],
        it: ['Scarica e installa l\'ICA Driver ver. 5.0.1 (Mac) di Canon per questo scanner dal sito di supporto Canon (l\'utente l\'ha preso da Canon Asia).', 'Collega lo scanner direttamente a una porta USB del Mac (va bene un adattatore Apple da USB-C a USB). Hub, dock e porte del monitor non hanno funzionato.', 'Apri Acquisizione Immagine; lo scanner dovrebbe comparire lì.'],
        ja: ['Canon のサポートサイトから、このスキャナー用の ICA Driver Ver.5.0.1（Mac）をダウンロードしてインストールします（ユーザーは Canon Asia から入手）。', 'スキャナーを Mac の USB ポートに直接つなぎます（Apple の USB-C - USB アダプタは可）。ハブ、ドック、ディスプレイのポートでは動作しませんでした。', '「イメージキャプチャ」を開くと、スキャナーが表示されるはずです。'],
        nl: ['Download en installeer Canons ICA Driver ver. 5.0.1 (Mac) voor deze scanner van de supportsite van Canon (de gebruiker haalde hem bij Canon Asia).', 'Sluit de scanner rechtstreeks aan op een USB-poort van de Mac (een Apple USB-C-naar-USB-adapter is prima). Hubs, docks en monitorpoorten werkten niet.', 'Open Digitale foto\'s; de scanner zou daar moeten verschijnen.'],
        pt: ['Baixe e instale o ICA Driver ver. 5.0.1 (Mac) da Canon para este scanner no site de suporte da Canon (o usuário o obteve na Canon Asia).', 'Conecte o scanner direto a uma porta USB do Mac (um adaptador Apple de USB-C para USB serve). Hubs, docks e portas de monitor não funcionaram.', 'Abra a Captura de Imagem; o scanner deve aparecer lá.'],
        tr: ['Canon destek sitesinden bu tarayıcı için Canon\'un ICA Driver Ver. 5.0.1 (Mac) sürücüsünü indirip kur (kullanıcı Canon Asia\'dan aldı).', 'Tarayıcıyı doğrudan Mac\'in bir USB bağlantı noktasına tak (Apple USB-C - USB adaptörü olur). Hub, dock ve monitör bağlantı noktaları çalışmadı.', 'Görüntü Yakalama\'yı aç; tarayıcı orada görünmeli.'],
      },
      source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Scanners/CanoScan-9000F-Mark-II-macOS-Sonoma-and-Sequoia-compatibility/m-p/516588' },
      reported: '2024-12',
    },
  ],
  'hp-deskjet-3630': [
    {
      system: 'windows-11', status: 'workaround',
      summary: {
        en: 'Printing worked on Windows 11 but scanning failed in HP Smart; scanning once through HP Printer Assistant fixed it, and HP Smart scanning then worked again.',
        de: 'Drucken funktionierte unter Windows 11, Scannen in HP Smart aber nicht; einmal über den HP Printer Assistant zu scannen löste das Problem, danach klappte auch das Scannen in HP Smart wieder.',
        fr: "L'impression fonctionnait sous Windows 11 mais la numérisation échouait dans HP Smart ; numériser une fois via HP Printer Assistant a réglé le problème, et HP Smart a ensuite refonctionné.",
        es: 'La impresión funcionaba en Windows 11 pero el escaneo fallaba en HP Smart; escanear una vez con HP Printer Assistant lo solucionó y luego el escaneo en HP Smart volvió a funcionar.',
        it: 'La stampa funzionava su Windows 11 ma la scansione falliva in HP Smart; scansionare una volta con HP Printer Assistant ha risolto e poi anche HP Smart è tornato a scansionare.',
        ja: 'Windows 11 で印刷はできたものの HP Smart でスキャンできませんでしたが、一度 HP Printer Assistant からスキャンすると直り、その後は HP Smart でもスキャンできるようになりました。',
        nl: 'Printen werkte op Windows 11, maar scannen mislukte in HP Smart; één keer scannen via HP Printer Assistant loste het op, daarna werkte scannen in HP Smart weer.',
        pt: 'A impressão funcionava no Windows 11, mas a digitalização falhava no HP Smart; digitalizar uma vez pelo HP Printer Assistant resolveu, e depois o HP Smart voltou a digitalizar.',
        tr: 'Windows 11\'de yazdırma çalışıyor ama HP Smart\'ta tarama başarısız oluyordu; bir kez HP Printer Assistant üzerinden taramak sorunu çözdü ve ardından HP Smart\'ta tarama da yeniden çalıştı.',
      },
      steps: {
        en: ['Open Control Panel › Devices and Printers and double-click the DeskJet 3630 to open HP Printer Assistant.', 'Choose Scan and scan a page from there.', 'Try scanning in HP Smart again.'],
        de: ['Öffne Systemsteuerung › Geräte und Drucker und doppelklicke auf den DeskJet 3630, um den HP Printer Assistant zu öffnen.', 'Wähle „Scannen“ und scanne von dort eine Seite.', 'Versuche danach erneut, in HP Smart zu scannen.'],
        fr: ['Ouvrez Panneau de configuration › Périphériques et imprimantes et double-cliquez sur la DeskJet 3630 pour ouvrir HP Printer Assistant.', 'Choisissez Numériser et numérisez une page depuis là.', 'Réessayez ensuite de numériser dans HP Smart.'],
        es: ['Abre Panel de control › Dispositivos e impresoras y haz doble clic en la DeskJet 3630 para abrir HP Printer Assistant.', 'Elige Escanear y escanea una página desde allí.', 'Vuelve a intentar escanear en HP Smart.'],
        it: ['Apri Pannello di controllo › Dispositivi e stampanti e fai doppio clic sulla DeskJet 3630 per aprire HP Printer Assistant.', 'Scegli Scansione e acquisisci una pagina da lì.', 'Riprova poi a scansionare in HP Smart.'],
        ja: ['コントロールパネル › デバイスとプリンター で DeskJet 3630 をダブルクリックし、HP Printer Assistant を開きます。', '「スキャン」を選び、そこから1ページスキャンします。', 'その後、HP Smart でもう一度スキャンを試します。'],
        nl: ['Open Configuratiescherm › Apparaten en printers en dubbelklik op de DeskJet 3630 om HP Printer Assistant te openen.', 'Kies Scannen en scan van daaruit een pagina.', 'Probeer daarna opnieuw te scannen in HP Smart.'],
        pt: ['Abra Painel de Controle › Dispositivos e Impressoras e clique duas vezes na DeskJet 3630 para abrir o HP Printer Assistant.', 'Escolha Digitalizar e digitalize uma página por ali.', 'Depois tente digitalizar de novo no HP Smart.'],
        tr: ['Denetim Masası › Aygıtlar ve Yazıcılar\'ı aç ve HP Printer Assistant\'ı açmak için DeskJet 3630\'a çift tıkla.', 'Tara\'yı seç ve oradan bir sayfa tara.', 'Ardından HP Smart\'ta yeniden taramayı dene.'],
      },
      source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Scanning-Faxing-Copying/DeskJet-3630-SCANNER-does-not-work-with-Windows-11/td-p/8363544' },
      reported: '2022-05',
    },
  ],
  'canon-canoscan-lide-100': [
    {
      system: 'windows-11', status: 'workaround',
      summary: {
        en: "Canon has retired the LiDE 100 and ScanGear cannot talk to it on Windows 11, but a user got it scanning with Canon's Windows 7 64-bit driver and the free app NAPS2 using TWAIN.",
        de: 'Canon hat den LiDE 100 eingestellt und ScanGear kann unter Windows 11 nicht mit ihm kommunizieren, ein Nutzer scannt aber mit Canons 64-Bit-Treiber für Windows 7 und der kostenlosen App NAPS2 über TWAIN.',
        fr: "Canon a retiré le LiDE 100 et ScanGear ne communique pas avec lui sous Windows 11, mais un utilisateur numérise avec le pilote Windows 7 64 bits de Canon et l'application gratuite NAPS2 en TWAIN.",
        es: 'Canon retiró el LiDE 100 y ScanGear no se comunica con él en Windows 11, pero un usuario logró escanear con el controlador de Windows 7 de 64 bits de Canon y la app gratuita NAPS2 mediante TWAIN.',
        it: "Canon ha ritirato il LiDE 100 e ScanGear non comunica con esso su Windows 11, ma un utente scansiona con il driver Canon per Windows 7 a 64 bit e l'app gratuita NAPS2 tramite TWAIN.",
        ja: 'Canon は LiDE 100 のサポートを終了しており、Windows 11 では ScanGear が通信できませんが、Canon の Windows 7 64ビット用ドライバーと無料アプリ NAPS2（TWAIN）でスキャンできたユーザーがいます。',
        nl: 'Canon heeft de LiDE 100 uit de handel genomen en ScanGear kan er op Windows 11 niet mee communiceren, maar een gebruiker scant met Canons 64-bits Windows 7-driver en de gratis app NAPS2 via TWAIN.',
        pt: 'A Canon descontinuou o LiDE 100 e o ScanGear não se comunica com ele no Windows 11, mas um usuário digitaliza com o driver de Windows 7 64 bits da Canon e o app gratuito NAPS2 via TWAIN.',
        tr: 'Canon LiDE 100\'ün desteğini bitirdi ve ScanGear Windows 11\'de onunla iletişim kuramıyor; ancak bir kullanıcı Canon\'un Windows 7 64 bit sürücüsü ve ücretsiz NAPS2 uygulamasıyla (TWAIN) tarayabiliyor.',
      },
      steps: {
        en: ["Install Canon's Windows 7 64-bit scanner driver for the LiDE 100 from Canon's support site.", 'Install NAPS2 (free) and add the scanner as a TWAIN device.', 'Scan from NAPS2.'],
        de: ['Installiere Canons 64-Bit-Scannertreiber für Windows 7 für den LiDE 100 von Canons Support-Website.', 'Installiere NAPS2 (kostenlos) und füge den Scanner als TWAIN-Gerät hinzu.', 'Scanne aus NAPS2 heraus.'],
        fr: ["Installez le pilote de scanner Windows 7 64 bits du LiDE 100 depuis le site d'assistance de Canon.", 'Installez NAPS2 (gratuit) et ajoutez le scanner comme périphérique TWAIN.', 'Numérisez depuis NAPS2.'],
        es: ['Instala el controlador de escáner de Windows 7 de 64 bits del LiDE 100 desde el sitio de soporte de Canon.', 'Instala NAPS2 (gratis) y añade el escáner como dispositivo TWAIN.', 'Escanea desde NAPS2.'],
        it: ['Installa il driver dello scanner per Windows 7 a 64 bit del LiDE 100 dal sito di supporto Canon.', 'Installa NAPS2 (gratuito) e aggiungi lo scanner come dispositivo TWAIN.', 'Scansiona da NAPS2.'],
        ja: ['Canon のサポートサイトから LiDE 100 の Windows 7 64ビット用スキャナードライバーをインストールします。', 'NAPS2（無料）をインストールし、スキャナーを TWAIN デバイスとして追加します。', 'NAPS2 からスキャンします。'],
        nl: ['Installeer Canons 64-bits Windows 7-scannerdriver voor de LiDE 100 van de supportsite van Canon.', 'Installeer NAPS2 (gratis) en voeg de scanner toe als TWAIN-apparaat.', 'Scan vanuit NAPS2.'],
        pt: ['Instale o driver de scanner de Windows 7 64 bits do LiDE 100 pelo site de suporte da Canon.', 'Instale o NAPS2 (grátis) e adicione o scanner como dispositivo TWAIN.', 'Digitalize pelo NAPS2.'],
        tr: ['Canon destek sitesinden LiDE 100 için Windows 7 64 bit tarayıcı sürücüsünü kur.', 'NAPS2\'yi (ücretsiz) kur ve tarayıcıyı TWAIN aygıtı olarak ekle.', 'NAPS2 üzerinden tara.'],
      },
      source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Scanners/Can-t-use-LiDE-100-scanner-with-Windows-11/m-p/465239' },
      reported: '2024-09',
    },
  ],
  'hp-laserjet-p1005': [
    {
      system: 'macos', status: 'broken',
      summary: {
        en: 'HP says it provides Mac drivers for the LaserJet P1005 only up to macOS 12 Monterey and has no certified driver for macOS 15 Sequoia or later.',
        de: 'Laut HP gibt es Mac-Treiber für den LaserJet P1005 nur bis macOS 12 Monterey und keinen zertifizierten Treiber für macOS 15 Sequoia oder neuer.',
        fr: "Selon HP, les pilotes Mac de la LaserJet P1005 ne vont que jusqu'à macOS 12 Monterey et il n'existe aucun pilote certifié pour macOS 15 Sequoia ou plus récent.",
        es: 'HP indica que solo ofrece controladores para Mac de la LaserJet P1005 hasta macOS 12 Monterey y que no hay controlador certificado para macOS 15 Sequoia o posterior.',
        it: 'HP dichiara di fornire driver Mac per la LaserJet P1005 solo fino a macOS 12 Monterey e di non avere driver certificati per macOS 15 Sequoia o successivi.',
        ja: 'HP によると LaserJet P1005 の Mac 用ドライバーは macOS 12 Monterey までで、macOS 15 Sequoia 以降の認定ドライバーはありません。',
        nl: 'Volgens HP zijn er Mac-drivers voor de LaserJet P1005 alleen tot en met macOS 12 Monterey en is er geen gecertificeerde driver voor macOS 15 Sequoia of nieuwer.',
        pt: 'A HP diz que só oferece drivers para Mac da LaserJet P1005 até o macOS 12 Monterey e que não há driver certificado para o macOS 15 Sequoia ou posterior.',
        tr: 'HP\'ye göre LaserJet P1005 için Mac sürücüleri yalnızca macOS 12 Monterey\'e kadar var; macOS 15 Sequoia ve sonrası için onaylı sürücü yok.',
      },
      source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/LaserJet-Printing/P1005-on-macOS-Seqoia-15-7/td-p/9550658' },
    },
  ],
};
