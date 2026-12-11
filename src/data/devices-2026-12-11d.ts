// Run 2026-12-11d: Windows 11 / macOS reports for older Canon PIXMA, imageCLASS, HP LaserJet/OfficeJet, Epson Expression and CanoScan models.
// Every report links to the thread it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';

const AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const LASER_AIO: Localized<string> = { en: 'Laser all-in-one', de: 'Laser-Multifunktionsgerät', fr: 'Multifonction laser', es: 'Multifunción láser', it: 'Multifunzione laser', ja: 'レーザー複合機', nl: 'Laser-all-in-one', pt: 'Multifuncional a laser', tr: 'Lazer çok fonksiyonlu' };
const LASER: Localized<string> = { en: 'Mono laser printer', de: 'S/W-Laserdrucker', fr: 'Imprimante laser monochrome', es: 'Impresora láser monocromo', it: 'Stampante laser monocromatica', ja: 'モノクロレーザープリンター', nl: 'Zwart-wit laserprinter', pt: 'Impressora laser monocromática', tr: 'Siyah-beyaz lazer yazıcı' };

export const run20261211d: Device[] = [
  {
    slug: 'canon-imageclass-mf4890dw', type: 'printers', brand: 'Canon', model: 'imageCLASS MF4890dw', kind: LASER_AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Canon's Windows 11 driver often failed to find the printer over USB or showed \"Driver is unavailable\"; one user fixed it by running the Windows printer troubleshooter and rebooting, another by letting the installer search for the printer's IP address.",
          de: 'Canons Windows-11-Treiber fand den Drucker per USB oft nicht oder meldete „Treiber ist nicht verfügbar“; ein Nutzer löste es mit der Windows-Problembehandlung für Drucker und einem Neustart, ein anderer, indem der Installer über die IP-Adresse des Druckers suchte.',
          fr: "Le pilote Windows 11 de Canon ne trouvait souvent pas l'imprimante en USB ou affichait « Pilote non disponible » ; un utilisateur a réglé le problème avec l'utilitaire de résolution des problèmes d'imprimante de Windows et un redémarrage, un autre en laissant l'installateur chercher l'adresse IP de l'imprimante.",
          es: 'El controlador de Windows 11 de Canon a menudo no encontraba la impresora por USB o mostraba «Controlador no disponible»; un usuario lo arregló con el solucionador de problemas de impresora de Windows y un reinicio, otro dejando que el instalador buscara la dirección IP de la impresora.',
          it: "Il driver Canon per Windows 11 spesso non trovava la stampante via USB o mostrava «Driver non disponibile»; un utente ha risolto con lo strumento di risoluzione dei problemi della stampante di Windows e un riavvio, un altro facendo cercare all'installer l'indirizzo IP della stampante.",
          ja: 'Canon の Windows 11 用ドライバーでは USB 接続のプリンターが見つからない、または「ドライバーは利用できません」と表示されることが多く、あるユーザーは Windows のプリンタートラブルシューティングと再起動で、別のユーザーはインストーラーにプリンターの IP アドレスで検索させて解決しました。',
          nl: 'Canons Windows 11-driver vond de printer via USB vaak niet of meldde "Stuurprogramma is niet beschikbaar"; een gebruiker loste het op met de Windows-probleemoplosser voor printers en een herstart, een ander door het installatieprogramma op het IP-adres van de printer te laten zoeken.',
          pt: 'O driver de Windows 11 da Canon muitas vezes não encontrava a impressora via USB ou mostrava "Driver indisponível"; um usuário resolveu com a solução de problemas de impressora do Windows e uma reinicialização, outro deixando o instalador procurar o endereço IP da impressora.',
          tr: 'Canon\'un Windows 11 sürücüsü yazıcıyı USB üzerinden çoğu zaman bulamadı ya da "Sürücü kullanılamıyor" hatası verdi; bir kullanıcı Windows yazıcı sorun gidericisini çalıştırıp yeniden başlatarak, bir diğeri yükleyiciye yazıcının IP adresiyle arama yaptırarak sorunu çözdü.',
        },
        steps: {
          en: ['Run the Windows printer troubleshooter (Settings › System › Troubleshoot › Other troubleshooters › Printer) and let it apply its fixes.', 'Restart the PC.', "Run Canon's installer for the MF4890dw from Canon's support site again. On a network, if it does not find the printer, choose the option to search by IP address (the IP is shown on the printer's network settings page)."],
          de: ['Führe die Windows-Problembehandlung für Drucker aus (Einstellungen › System › Problembehandlung › Andere Problembehandlungen › Drucker) und lass sie ihre Korrekturen anwenden.', 'Starte den PC neu.', 'Führe Canons Installer für den MF4890dw von Canons Support-Website erneut aus. Findet er den Drucker im Netzwerk nicht, wähle die Suche per IP-Adresse (die IP steht in den Netzwerkeinstellungen des Druckers).'],
          fr: ["Lancez l'utilitaire de résolution des problèmes d'imprimante de Windows (Paramètres › Système › Résolution des problèmes › Autres utilitaires › Imprimante) et laissez-le appliquer ses corrections.", 'Redémarrez le PC.', "Relancez le programme d'installation Canon du MF4890dw depuis le site d'assistance de Canon. En réseau, s'il ne trouve pas l'imprimante, choisissez la recherche par adresse IP (l'IP figure dans les paramètres réseau de l'imprimante)."],
          es: ['Ejecuta el solucionador de problemas de impresora de Windows (Configuración › Sistema › Solucionar problemas › Otros solucionadores › Impresora) y deja que aplique sus correcciones.', 'Reinicia el PC.', 'Vuelve a ejecutar el instalador de Canon para la MF4890dw desde el sitio de soporte de Canon. En red, si no encuentra la impresora, elige buscar por dirección IP (la IP aparece en los ajustes de red de la impresora).'],
          it: ["Esegui lo strumento di risoluzione dei problemi della stampante di Windows (Impostazioni › Sistema › Risoluzione problemi › Altri strumenti › Stampante) e lascia che applichi le correzioni.", 'Riavvia il PC.', "Esegui di nuovo l'installer Canon della MF4890dw dal sito di supporto Canon. In rete, se non trova la stampante, scegli la ricerca per indirizzo IP (l'IP è nelle impostazioni di rete della stampante)."],
          ja: ['Windows のプリンタートラブルシューティング（設定 › システム › トラブルシューティング › その他のトラブルシューティング ツール › プリンター）を実行し、修正を適用させます。', 'PC を再起動します。', 'Canon のサポートサイトから MF4890dw 用インストーラーを再度実行します。ネットワーク接続でプリンターが見つからない場合は、IP アドレスで検索するオプションを選びます（IP はプリンターのネットワーク設定に表示されます）。'],
          nl: ['Voer de Windows-probleemoplosser voor printers uit (Instellingen › Systeem › Probleemoplossing › Andere probleemoplossers › Printer) en laat hem zijn oplossingen toepassen.', 'Start de pc opnieuw op.', 'Voer Canons installatieprogramma voor de MF4890dw van Canons supportsite opnieuw uit. Vindt het de printer in het netwerk niet, kies dan zoeken op IP-adres (het IP staat in de netwerkinstellingen van de printer).'],
          pt: ['Execute a solução de problemas de impressora do Windows (Configurações › Sistema › Solução de problemas › Outras soluções › Impressora) e deixe-a aplicar as correções.', 'Reinicie o PC.', 'Execute de novo o instalador da Canon para a MF4890dw, baixado do site de suporte da Canon. Em rede, se ele não achar a impressora, escolha a busca por endereço IP (o IP aparece nas configurações de rede da impressora).'],
          tr: ['Windows yazıcı sorun gidericisini çalıştır (Ayarlar › Sistem › Sorun giderme › Diğer sorun gidericiler › Yazıcı) ve düzeltmeleri uygulamasına izin ver.', 'Bilgisayarı yeniden başlat.', 'Canon destek sitesinden MF4890dw yükleyicisini yeniden çalıştır. Ağda yazıcıyı bulamazsa IP adresiyle arama seçeneğini seç (IP, yazıcının ağ ayarlarında görünür).'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/Windows-11-driver-for-imageCLASS-MF4890dw-doesn-t-work/m-p/578589' },
        reported: '2025-12',
      },
    ],
  },
  {
    slug: 'canon-imageclass-lbp6000', type: 'printers', brand: 'Canon', model: 'imageCLASS LBP6000', kind: LASER,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Canon treats the LBP6000 as retired, but one owner got it printing on a new Windows 11 laptop after removing duplicate printer entries, fully reinstalling Canon's driver and powering the printer on before the PC.",
          de: 'Canon führt den LBP6000 als eingestellt, ein Besitzer brachte ihn aber auf einem neuen Windows-11-Laptop zum Drucken, nachdem er doppelte Druckereinträge entfernt, Canons Treiber komplett neu installiert und den Drucker vor dem PC eingeschaltet hatte.',
          fr: "Canon considère la LBP6000 comme retirée, mais un propriétaire l'a fait imprimer sur un nouveau portable Windows 11 après avoir supprimé les doublons d'imprimante, réinstallé entièrement le pilote Canon et allumé l'imprimante avant le PC.",
          es: 'Canon da la LBP6000 por retirada, pero un usuario logró imprimir en un portátil nuevo con Windows 11 tras quitar las entradas duplicadas de impresora, reinstalar por completo el controlador de Canon y encender la impresora antes que el PC.',
          it: "Canon considera la LBP6000 ritirata, ma un proprietario l'ha fatta stampare su un nuovo portatile Windows 11 dopo aver rimosso le voci di stampante duplicate, reinstallato completamente il driver Canon e acceso la stampante prima del PC.",
          ja: 'Canon は LBP6000 を販売終了機としていますが、ある所有者は重複したプリンター項目を削除し、Canon のドライバーを完全に入れ直し、PC より先にプリンターの電源を入れることで、新しい Windows 11 ノート PC から印刷できるようになりました。',
          nl: 'Canon beschouwt de LBP6000 als uit de handel, maar een eigenaar kreeg hem aan het printen op een nieuwe Windows 11-laptop na het verwijderen van dubbele printervermeldingen, een volledige herinstallatie van Canons driver en het inschakelen van de printer vóór de pc.',
          pt: 'A Canon considera a LBP6000 descontinuada, mas um dono conseguiu imprimir num notebook novo com Windows 11 depois de remover entradas de impressora duplicadas, reinstalar totalmente o driver da Canon e ligar a impressora antes do PC.',
          tr: 'Canon LBP6000\'i desteği biten model olarak görüyor; ancak bir kullanıcı yinelenen yazıcı kayıtlarını silip Canon sürücüsünü tamamen yeniden kurarak ve yazıcıyı bilgisayardan önce açarak yeni Windows 11 dizüstü bilgisayarından yazdırabildi.',
        },
        steps: {
          en: ['In Settings › Bluetooth & devices › Printers & scanners, remove every LBP6000/LBP6018 entry.', "If an earlier driver install failed, uninstall it completely, then install the LBP6000 driver again from Canon's support site.", 'Connect the USB cable, switch the printer on first, then start the laptop. The owner was not sure which of these steps made the difference.'],
          de: ['Entferne unter Einstellungen › Bluetooth und Geräte › Drucker & Scanner alle Einträge für LBP6000/LBP6018.', 'War eine frühere Treiberinstallation fehlgeschlagen, deinstalliere sie komplett und installiere den LBP6000-Treiber erneut von Canons Support-Website.', 'Schließe das USB-Kabel an, schalte zuerst den Drucker und dann den Laptop ein. Der Besitzer wusste nicht genau, welcher Schritt den Ausschlag gab.'],
          fr: ['Dans Paramètres › Bluetooth et appareils › Imprimantes et scanners, supprimez toutes les entrées LBP6000/LBP6018.', "Si une installation précédente du pilote a échoué, désinstallez-la entièrement, puis réinstallez le pilote LBP6000 depuis le site d'assistance de Canon.", "Branchez le câble USB, allumez d'abord l'imprimante, puis le portable. Le propriétaire ne savait pas exactement quelle étape avait réglé le problème."],
          es: ['En Configuración › Bluetooth y dispositivos › Impresoras y escáneres, quita todas las entradas LBP6000/LBP6018.', 'Si una instalación anterior del controlador falló, desinstálala por completo y vuelve a instalar el controlador de la LBP6000 desde el sitio de soporte de Canon.', 'Conecta el cable USB, enciende primero la impresora y luego el portátil. El usuario no estaba seguro de qué paso lo resolvió.'],
          it: ["In Impostazioni › Bluetooth e dispositivi › Stampanti e scanner, rimuovi tutte le voci LBP6000/LBP6018.", "Se un'installazione precedente del driver non è riuscita, disinstallala completamente e reinstalla il driver LBP6000 dal sito di supporto Canon.", 'Collega il cavo USB, accendi prima la stampante e poi il portatile. Il proprietario non era sicuro di quale passaggio abbia fatto la differenza.'],
          ja: ['設定 › Bluetooth とデバイス › プリンターとスキャナーで、LBP6000／LBP6018 の項目をすべて削除します。', '以前のドライバーのインストールに失敗していた場合は完全にアンインストールし、Canon のサポートサイトから LBP6000 用ドライバーを入れ直します。', 'USB ケーブルを接続し、先にプリンター、次にノート PC の電源を入れます。どの手順が効いたのかは所有者にも分からなかったそうです。'],
          nl: ['Verwijder via Instellingen › Bluetooth en apparaten › Printers en scanners alle vermeldingen voor LBP6000/LBP6018.', 'Is een eerdere driverinstallatie mislukt, verwijder die dan volledig en installeer de LBP6000-driver opnieuw van Canons supportsite.', 'Sluit de USB-kabel aan, zet eerst de printer aan en daarna de laptop. De eigenaar wist niet zeker welke stap het verschil maakte.'],
          pt: ['Em Configurações › Bluetooth e dispositivos › Impressoras e scanners, remova todas as entradas LBP6000/LBP6018.', 'Se uma instalação anterior do driver falhou, desinstale-a por completo e instale de novo o driver da LBP6000 pelo site de suporte da Canon.', 'Conecte o cabo USB, ligue primeiro a impressora e depois o notebook. O dono não tinha certeza de qual passo resolveu.'],
          tr: ['Ayarlar › Bluetooth ve cihazlar › Yazıcılar ve tarayıcılar bölümünden tüm LBP6000/LBP6018 kayıtlarını kaldır.', 'Önceki bir sürücü kurulumu başarısız olduysa onu tamamen kaldır, ardından Canon destek sitesinden LBP6000 sürücüsünü yeniden kur.', 'USB kablosunu tak, önce yazıcıyı sonra dizüstü bilgisayarı aç. Kullanıcı hangi adımın işe yaradığından emin değildi.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Office-Printers/trouble-setting-up-LBP6000-on-a-new-laptop/m-p/425252' },
      },
    ],
  },
  {
    slug: 'canon-pixma-mg2522', type: 'printers', brand: 'Canon', model: 'PIXMA MG2522', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Printing worked but the scanner did not respond on Windows 11 until a clean reinstall of Canon's MG2522/MG2525 MP Drivers 1.02, which another user confirmed fixed it.",
          de: 'Drucken ging, der Scanner reagierte unter Windows 11 aber nicht, bis Canons MG2522/MG2525 MP Drivers 1.02 sauber neu installiert wurden; ein weiterer Nutzer bestätigte, dass das half.',
          fr: "L'impression fonctionnait mais le scanner ne répondait pas sous Windows 11 jusqu'à une réinstallation propre des MG2522/MG2525 MP Drivers 1.02 de Canon, ce qu'un autre utilisateur a confirmé.",
          es: 'La impresión funcionaba pero el escáner no respondía en Windows 11 hasta una reinstalación limpia de los MG2522/MG2525 MP Drivers 1.02 de Canon, algo que otro usuario confirmó.',
          it: 'La stampa funzionava ma lo scanner non rispondeva su Windows 11 fino a una reinstallazione pulita dei MG2522/MG2525 MP Drivers 1.02 di Canon, come confermato da un altro utente.',
          ja: 'Windows 11 で印刷はできてもスキャナーが反応しませんでしたが、Canon の MG2522/MG2525 MP Drivers 1.02 をクリーンインストールすると解決し、別のユーザーもこれで直ったと報告しています。',
          nl: 'Afdrukken werkte maar de scanner reageerde niet onder Windows 11 tot een schone herinstallatie van Canons MG2522/MG2525 MP Drivers 1.02, wat een andere gebruiker bevestigde.',
          pt: 'A impressão funcionava, mas o scanner não respondia no Windows 11 até uma reinstalação limpa dos MG2522/MG2525 MP Drivers 1.02 da Canon, o que outro usuário confirmou.',
          tr: 'Windows 11\'de yazdırma çalışıyor ama tarayıcı yanıt vermiyordu; Canon\'un MG2522/MG2525 MP Drivers 1.02 paketinin temiz kurulumu sorunu çözdü ve başka bir kullanıcı da bunu doğruladı.',
        },
        steps: {
          en: ['Unplug the USB cable and remove every "Canon MG2500 series" device from Devices and Printers.', 'Uninstall "Canon MG2500 series MP Drivers" in Programs and Features and restart.', "Download MG2522/MG2525 MP Drivers Ver.1.02 for Windows from Canon's support site, run it and connect the USB cable when the installer asks."],
          de: ['Ziehe das USB-Kabel ab und entferne alle Geräte „Canon MG2500 series“ unter Geräte und Drucker.', 'Deinstalliere „Canon MG2500 series MP Drivers“ unter Programme und Features und starte neu.', 'Lade MG2522/MG2525 MP Drivers Ver.1.02 für Windows von Canons Support-Website herunter, führe sie aus und schließe das USB-Kabel an, wenn der Installer dazu auffordert.'],
          fr: ['Débranchez le câble USB et supprimez tous les périphériques « Canon MG2500 series » dans Périphériques et imprimantes.', 'Désinstallez « Canon MG2500 series MP Drivers » dans Programmes et fonctionnalités et redémarrez.', "Téléchargez MG2522/MG2525 MP Drivers Ver.1.02 pour Windows sur le site d'assistance de Canon, lancez-le et branchez le câble USB quand l'installateur le demande."],
          es: ['Desconecta el cable USB y quita todos los dispositivos «Canon MG2500 series» en Dispositivos e impresoras.', 'Desinstala «Canon MG2500 series MP Drivers» en Programas y características y reinicia.', 'Descarga MG2522/MG2525 MP Drivers Ver.1.02 para Windows desde el sitio de soporte de Canon, ejecútalo y conecta el cable USB cuando el instalador lo pida.'],
          it: ['Scollega il cavo USB e rimuovi tutti i dispositivi «Canon MG2500 series» da Dispositivi e stampanti.', 'Disinstalla «Canon MG2500 series MP Drivers» da Programmi e funzionalità e riavvia.', "Scarica MG2522/MG2525 MP Drivers Ver.1.02 per Windows dal sito di supporto Canon, eseguilo e collega il cavo USB quando l'installer lo chiede."],
          ja: ['USB ケーブルを抜き、デバイスとプリンターから「Canon MG2500 series」のデバイスをすべて削除します。', 'プログラムと機能で「Canon MG2500 series MP Drivers」をアンインストールし、再起動します。', 'Canon のサポートサイトから Windows 用 MG2522/MG2525 MP Drivers Ver.1.02 をダウンロードして実行し、インストーラーの指示が出たら USB ケーブルを接続します。'],
          nl: ['Koppel de USB-kabel los en verwijder alle apparaten "Canon MG2500 series" via Apparaten en printers.', 'Verwijder "Canon MG2500 series MP Drivers" via Programma\'s en onderdelen en start opnieuw op.', 'Download MG2522/MG2525 MP Drivers Ver.1.02 voor Windows van Canons supportsite, voer het uit en sluit de USB-kabel aan wanneer het installatieprogramma erom vraagt.'],
          pt: ['Desconecte o cabo USB e remova todos os dispositivos "Canon MG2500 series" em Dispositivos e Impressoras.', 'Desinstale "Canon MG2500 series MP Drivers" em Programas e Recursos e reinicie.', 'Baixe o MG2522/MG2525 MP Drivers Ver.1.02 para Windows no site de suporte da Canon, execute-o e conecte o cabo USB quando o instalador pedir.'],
          tr: ['USB kablosunu çıkar ve Aygıtlar ve Yazıcılar\'dan tüm "Canon MG2500 series" aygıtlarını kaldır.', 'Programlar ve Özellikler\'den "Canon MG2500 series MP Drivers"ı kaldır ve yeniden başlat.', 'Canon destek sitesinden Windows için MG2522/MG2525 MP Drivers Ver.1.02\'yi indir, çalıştır ve yükleyici istediğinde USB kablosunu tak.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/Windows-11-want-read-the-scanner-for-MG2522/m-p/372795' },
        reported: '2022-05',
      },
    ],
  },
  {
    slug: 'canon-pixma-mg6220', type: 'printers', brand: 'Canon', model: 'PIXMA MG6220', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'broken',
        summary: {
          en: "After an upgrade to Windows 11 the MG6220 still printed but no longer scanned; Canon says the model is not supported on Windows 11 and its Windows 10 driver is an unsupported try with no guarantee.",
          de: 'Nach dem Upgrade auf Windows 11 druckte der MG6220 noch, scannte aber nicht mehr; laut Canon wird das Modell unter Windows 11 nicht unterstützt, der Windows-10-Treiber ist nur ein Versuch ohne Gewähr.',
          fr: "Après le passage à Windows 11, la MG6220 imprimait encore mais ne numérisait plus ; Canon indique que le modèle n'est pas pris en charge sous Windows 11 et que son pilote Windows 10 n'est qu'un essai sans garantie.",
          es: 'Tras actualizar a Windows 11, la MG6220 seguía imprimiendo pero ya no escaneaba; Canon dice que el modelo no es compatible con Windows 11 y que su controlador de Windows 10 es solo una prueba sin garantía.',
          it: "Dopo l'aggiornamento a Windows 11 la MG6220 stampava ancora ma non scansionava più; Canon afferma che il modello non è supportato su Windows 11 e che il driver per Windows 10 è solo un tentativo senza garanzia.",
          ja: 'Windows 11 にアップグレード後、MG6220 は印刷はできてもスキャンできなくなりました。Canon はこの機種を Windows 11 非対応とし、Windows 10 用ドライバーは動作保証のない試用扱いだとしています。',
          nl: 'Na de upgrade naar Windows 11 printte de MG6220 nog wel maar scande hij niet meer; volgens Canon wordt het model niet ondersteund op Windows 11 en is de Windows 10-driver een poging zonder garantie.',
          pt: 'Depois da atualização para o Windows 11, a MG6220 ainda imprimia mas deixou de digitalizar; a Canon diz que o modelo não é compatível com o Windows 11 e que o driver de Windows 10 é só uma tentativa sem garantia.',
          tr: 'Windows 11\'e yükseltmeden sonra MG6220 yazdırmaya devam etti ama taramayı bıraktı; Canon modelin Windows 11\'de desteklenmediğini, Windows 10 sürücüsünün ise garantisi olmayan bir deneme olduğunu söylüyor.',
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/MG6200-and-Windows-11/m-p/365199' },
        reported: '2022-03',
      },
    ],
  },
  {
    slug: 'hp-laserjet-pro-p1102w', type: 'printers', brand: 'HP', model: 'LaserJet Pro P1102w', kind: LASER,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "HP does not list the P1102w for Windows 11, but one owner reports it installs reliably, with manual duplex, by running HPSetup.exe from HP's own driver package after removing old installs.",
          de: 'HP führt den P1102w nicht für Windows 11, ein Besitzer berichtet aber, dass er sich zuverlässig samt manuellem Duplex installieren lässt, wenn man nach dem Entfernen alter Installationen HPSetup.exe aus HPs eigenem Treiberpaket startet.',
          fr: "HP ne liste pas la P1102w pour Windows 11, mais un propriétaire indique qu'elle s'installe de façon fiable, avec le recto verso manuel, en lançant HPSetup.exe du paquet de pilotes HP après avoir supprimé les anciennes installations.",
          es: 'HP no incluye la P1102w para Windows 11, pero un usuario cuenta que se instala de forma fiable, con dúplex manual, ejecutando HPSetup.exe del paquete de controladores de HP tras quitar las instalaciones anteriores.',
          it: "HP non elenca la P1102w per Windows 11, ma un proprietario riferisce che si installa in modo affidabile, con fronte-retro manuale, avviando HPSetup.exe dal pacchetto driver di HP dopo aver rimosso le vecchie installazioni.",
          ja: 'HP は P1102w を Windows 11 対応機種に挙げていませんが、ある所有者によると、古いインストールを削除してから HP のドライバーパッケージ内の HPSetup.exe を実行すれば、手動両面印刷も含めて確実にインストールできるとのことです。',
          nl: 'HP vermeldt de P1102w niet voor Windows 11, maar een eigenaar meldt dat hij betrouwbaar installeert, met handmatig dubbelzijdig printen, door na het verwijderen van oude installaties HPSetup.exe uit HP\'s eigen driverpakket te starten.',
          pt: 'A HP não lista a P1102w para Windows 11, mas um dono relata que ela instala de forma confiável, com duplex manual, executando o HPSetup.exe do pacote de drivers da própria HP depois de remover instalações antigas.',
          tr: 'HP, P1102w\'yi Windows 11 için listelemiyor; ancak bir kullanıcı eski kurulumları kaldırdıktan sonra HP\'nin kendi sürücü paketindeki HPSetup.exe\'yi çalıştırınca yazıcının manuel çift taraflı yazdırma dahil sorunsuz kurulduğunu bildiriyor.',
        },
        steps: {
          en: ['Remove any previous installation of the printer and its software.', 'Connect the printer to the PC with a USB cable.', "Download the P1102w driver package from HP's support site, open its folder and run HPSetup.exe.", 'When asked, choose to use the printer over Wi-Fi; if it was set up before, pick the option to find it by its IP address.'],
          de: ['Entferne jede frühere Installation des Druckers und seiner Software.', 'Verbinde den Drucker per USB-Kabel mit dem PC.', 'Lade das P1102w-Treiberpaket von HPs Support-Website herunter, öffne den Ordner und starte HPSetup.exe.', 'Wähle bei der Abfrage die Nutzung per WLAN; war der Drucker schon eingerichtet, wähle die Suche über seine IP-Adresse.'],
          fr: ["Supprimez toute installation précédente de l'imprimante et de ses logiciels.", "Reliez l'imprimante au PC avec un câble USB.", "Téléchargez le paquet de pilotes P1102w sur le site d'assistance HP, ouvrez son dossier et lancez HPSetup.exe.", "Quand on vous le demande, choisissez l'utilisation en Wi-Fi ; si l'imprimante était déjà configurée, choisissez de la trouver par son adresse IP."],
          es: ['Quita cualquier instalación anterior de la impresora y su software.', 'Conecta la impresora al PC con un cable USB.', 'Descarga el paquete de controladores de la P1102w desde el sitio de soporte de HP, abre su carpeta y ejecuta HPSetup.exe.', 'Cuando lo pida, elige usar la impresora por Wi-Fi; si ya estaba configurada, elige buscarla por su dirección IP.'],
          it: ['Rimuovi qualsiasi installazione precedente della stampante e del suo software.', 'Collega la stampante al PC con un cavo USB.', 'Scarica il pacchetto driver della P1102w dal sito di supporto HP, apri la cartella ed esegui HPSetup.exe.', "Quando richiesto, scegli l'uso via Wi-Fi; se la stampante era già configurata, scegli di trovarla tramite indirizzo IP."],
          ja: ['プリンターとそのソフトウェアの以前のインストールをすべて削除します。', 'USB ケーブルでプリンターを PC に接続します。', 'HP のサポートサイトから P1102w 用ドライバーパッケージをダウンロードし、フォルダーを開いて HPSetup.exe を実行します。', '確認が出たら Wi-Fi で使用する方を選びます。以前に設定していた場合は IP アドレスで検出するオプションを選びます。'],
          nl: ['Verwijder elke eerdere installatie van de printer en zijn software.', 'Sluit de printer met een USB-kabel aan op de pc.', 'Download het P1102w-driverpakket van HP\'s supportsite, open de map en start HPSetup.exe.', 'Kies op de vraag voor gebruik via wifi; was de printer al eerder ingesteld, kies dan zoeken op IP-adres.'],
          pt: ['Remova qualquer instalação anterior da impressora e do software dela.', 'Conecte a impressora ao PC com um cabo USB.', 'Baixe o pacote de drivers da P1102w no site de suporte da HP, abra a pasta e execute o HPSetup.exe.', 'Quando perguntado, escolha usar a impressora por Wi-Fi; se ela já tinha sido configurada, escolha encontrá-la pelo endereço IP.'],
          tr: ['Yazıcının ve yazılımının önceki tüm kurulumlarını kaldır.', 'Yazıcıyı USB kablosuyla bilgisayara bağla.', 'HP destek sitesinden P1102w sürücü paketini indir, klasörünü aç ve HPSetup.exe\'yi çalıştır.', 'Sorulduğunda yazıcıyı Wi-Fi üzerinden kullanmayı seç; daha önce kurulduysa IP adresiyle bulma seçeneğini seç.'],
        },
        source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printers-Archive-Read-Only/Installing-LaserJet-P1102W-on-Windows-11/td-p/8606506' },
        reported: '2023-01',
      },
    ],
  },
  {
    slug: 'hp-officejet-4630', type: 'printers', brand: 'HP', model: 'OfficeJet 4630 e-All-in-One', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'works',
        summary: {
          en: "HP's support agent confirmed the OfficeJet 4630 is compatible with Windows 11 and installs with HP's Full Feature Software and Drivers package for Windows 11.",
          de: 'Ein HP-Supportmitarbeiter bestätigte, dass der OfficeJet 4630 mit Windows 11 kompatibel ist und sich mit HPs Paket „Full Feature Software and Drivers“ für Windows 11 installieren lässt.',
          fr: "Un agent du support HP a confirmé que l'OfficeJet 4630 est compatible avec Windows 11 et s'installe avec le paquet Full Feature Software and Drivers de HP pour Windows 11.",
          es: 'Un agente de soporte de HP confirmó que la OfficeJet 4630 es compatible con Windows 11 y se instala con el paquete Full Feature Software and Drivers de HP para Windows 11.',
          it: "Un addetto al supporto HP ha confermato che la OfficeJet 4630 è compatibile con Windows 11 e si installa con il pacchetto Full Feature Software and Drivers di HP per Windows 11.",
          ja: 'HP のサポート担当者は、OfficeJet 4630 が Windows 11 に対応しており、HP の Windows 11 用 Full Feature Software and Drivers パッケージでインストールできると回答しています。',
          nl: 'Een HP-supportmedewerker bevestigde dat de OfficeJet 4630 compatibel is met Windows 11 en installeert met HP\'s pakket Full Feature Software and Drivers voor Windows 11.',
          pt: 'Um atendente de suporte da HP confirmou que a OfficeJet 4630 é compatível com o Windows 11 e instala com o pacote Full Feature Software and Drivers da HP para Windows 11.',
          tr: 'Bir HP destek temsilcisi, OfficeJet 4630\'un Windows 11 ile uyumlu olduğunu ve HP\'nin Windows 11 için Full Feature Software and Drivers paketiyle kurulduğunu doğruladı.',
        },
        steps: {
          en: ['If an older HP OfficeJet 4630 setup exists, uninstall it in Programs and Features; unplug the USB cable.', "Download Full Feature Software and Drivers for Windows 11 from HP's support page for the OfficeJet 4630 and run it.", 'Connect by USB or Wi-Fi only when the installer asks; for Wi-Fi, keep the printer and PC on the same network.'],
          de: ['Gibt es eine ältere Installation des HP OfficeJet 4630, deinstalliere sie unter Programme und Features und ziehe das USB-Kabel ab.', 'Lade „Full Feature Software and Drivers“ für Windows 11 von HPs Support-Seite des OfficeJet 4630 herunter und führe es aus.', 'Verbinde per USB oder WLAN erst, wenn der Installer dazu auffordert; per WLAN müssen Drucker und PC im selben Netz sein.'],
          fr: ["S'il existe une ancienne installation de la HP OfficeJet 4630, désinstallez-la dans Programmes et fonctionnalités et débranchez le câble USB.", "Téléchargez Full Feature Software and Drivers pour Windows 11 sur la page d'assistance HP de l'OfficeJet 4630 et lancez-le.", "Connectez en USB ou en Wi-Fi seulement quand l'installateur le demande ; en Wi-Fi, gardez l'imprimante et le PC sur le même réseau."],
          es: ['Si hay una instalación anterior de la HP OfficeJet 4630, desinstálala en Programas y características y desconecta el cable USB.', 'Descarga Full Feature Software and Drivers para Windows 11 desde la página de soporte de HP de la OfficeJet 4630 y ejecútalo.', 'Conecta por USB o Wi-Fi solo cuando el instalador lo pida; por Wi-Fi, mantén la impresora y el PC en la misma red.'],
          it: ["Se c'è una vecchia installazione della HP OfficeJet 4630, disinstallala da Programmi e funzionalità e scollega il cavo USB.", 'Scarica Full Feature Software and Drivers per Windows 11 dalla pagina di supporto HP della OfficeJet 4630 ed eseguilo.', "Collega via USB o Wi-Fi solo quando l'installer lo chiede; in Wi-Fi tieni stampante e PC sulla stessa rete."],
          ja: ['以前の HP OfficeJet 4630 のソフトがあれば、プログラムと機能でアンインストールし、USB ケーブルを抜きます。', 'HP の OfficeJet 4630 サポートページから Windows 11 用 Full Feature Software and Drivers をダウンロードして実行します。', 'USB または Wi-Fi の接続はインストーラーの指示が出てから行います。Wi-Fi の場合はプリンターと PC を同じネットワークにします。'],
          nl: ['Is er een oudere installatie van de HP OfficeJet 4630, verwijder die via Programma\'s en onderdelen en koppel de USB-kabel los.', 'Download Full Feature Software and Drivers voor Windows 11 van HP\'s supportpagina van de OfficeJet 4630 en voer het uit.', 'Verbind via USB of wifi pas als het installatieprogramma erom vraagt; via wifi moeten printer en pc op hetzelfde netwerk zitten.'],
          pt: ['Se houver uma instalação antiga da HP OfficeJet 4630, desinstale-a em Programas e Recursos e desconecte o cabo USB.', 'Baixe o Full Feature Software and Drivers para Windows 11 na página de suporte da HP da OfficeJet 4630 e execute-o.', 'Conecte por USB ou Wi-Fi só quando o instalador pedir; por Wi-Fi, deixe a impressora e o PC na mesma rede.'],
          tr: ['Eski bir HP OfficeJet 4630 kurulumu varsa Programlar ve Özellikler\'den kaldır ve USB kablosunu çıkar.', 'HP\'nin OfficeJet 4630 destek sayfasından Windows 11 için Full Feature Software and Drivers paketini indirip çalıştır.', 'USB veya Wi-Fi bağlantısını yalnızca yükleyici istediğinde yap; Wi-Fi\'de yazıcı ve bilgisayar aynı ağda olmalı.'],
        },
        source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Is-the-Officejet-printer-4630-compatible-with-Windows-11/m-p/9523746' },
        reported: '2025-11',
      },
    ],
  },
  {
    slug: 'epson-expression-premium-xp-820', type: 'printers', brand: 'Epson', model: 'Expression Premium XP-820', kind: AIO,
    reports: [
      {
        system: 'macos', status: 'workaround',
        summary: {
          en: 'On macOS Sequoia, Epson Scan 2 could not reach several Epson all-in-ones while printing still worked; the XP-820 owner got scanning back once Epson Scan 2 was allowed network access, and other users fixed it the same way under Local Network.',
          de: 'Unter macOS Sequoia erreichte Epson Scan 2 mehrere Epson-Multifunktionsgeräte nicht, obwohl das Drucken ging; beim XP-820 kehrte das Scannen zurück, sobald Epson Scan 2 Netzwerkzugriff erhielt, andere Nutzer lösten es genauso unter „Lokales Netzwerk“.',
          fr: "Sous macOS Sequoia, Epson Scan 2 ne joignait plus plusieurs multifonctions Epson alors que l'impression marchait ; le propriétaire de la XP-820 a retrouvé la numérisation dès qu'Epson Scan 2 a reçu l'accès réseau, et d'autres utilisateurs ont réglé le problème de la même façon dans Réseau local.",
          es: 'En macOS Sequoia, Epson Scan 2 no llegaba a varias multifunción Epson aunque la impresión funcionaba; el dueño de la XP-820 recuperó el escaneo al permitir el acceso a la red a Epson Scan 2, y otros usuarios lo arreglaron igual en Red local.',
          it: "Su macOS Sequoia, Epson Scan 2 non raggiungeva diverse multifunzione Epson mentre la stampa funzionava; il proprietario della XP-820 ha ripreso a scansionare dopo aver concesso a Epson Scan 2 l'accesso alla rete, e altri utenti hanno risolto allo stesso modo in Rete locale.",
          ja: 'macOS Sequoia では印刷はできても Epson Scan 2 が複数の Epson 複合機に接続できなくなりました。XP-820 の所有者は Epson Scan 2 にネットワークへのアクセスを許可するとスキャンが復活し、他のユーザーも「ローカルネットワーク」の設定で同様に解決しています。',
          nl: 'Onder macOS Sequoia kon Epson Scan 2 meerdere Epson-all-in-ones niet bereiken terwijl afdrukken werkte; de eigenaar van de XP-820 kon weer scannen zodra Epson Scan 2 netwerktoegang kreeg, en andere gebruikers losten het op dezelfde manier op via Lokaal netwerk.',
          pt: 'No macOS Sequoia, o Epson Scan 2 não alcançava várias multifuncionais Epson embora a impressão funcionasse; o dono da XP-820 voltou a digitalizar ao permitir acesso à rede para o Epson Scan 2, e outros usuários resolveram do mesmo jeito em Rede Local.',
          tr: 'macOS Sequoia\'da yazdırma çalışırken Epson Scan 2 birçok Epson çok fonksiyonlu cihaza bağlanamadı; XP-820 sahibi Epson Scan 2\'ye ağ erişimi verince taramaya yeniden kavuştu, diğer kullanıcılar da sorunu Yerel Ağ ayarından aynı şekilde çözdü.',
        },
        steps: {
          en: ['Open System Settings › Privacy & Security › Local Network.', 'Turn on Epson Scan 2 and Epson Scan 2 Utility (and any other Epson entries).', 'Start Epson Scan 2 again; if it asks for network access or to confirm the scanner, allow it. Image Capture also works as a fallback.'],
          de: ['Öffne Systemeinstellungen › Datenschutz & Sicherheit › Lokales Netzwerk.', 'Aktiviere Epson Scan 2 und Epson Scan 2 Utility (sowie alle anderen Epson-Einträge).', 'Starte Epson Scan 2 neu; fragt es nach Netzwerkzugriff oder nach dem Scanner, bestätige das. Die App „Digitale Bilder“ funktioniert ebenfalls als Ausweichlösung.'],
          fr: ['Ouvrez Réglages Système › Confidentialité et sécurité › Réseau local.', 'Activez Epson Scan 2 et Epson Scan 2 Utility (et toute autre entrée Epson).', "Relancez Epson Scan 2 ; s'il demande l'accès au réseau ou de confirmer le scanner, acceptez. Transfert d'images fonctionne aussi en dépannage."],
          es: ['Abre Ajustes del Sistema › Privacidad y seguridad › Red local.', 'Activa Epson Scan 2 y Epson Scan 2 Utility (y cualquier otra entrada de Epson).', 'Vuelve a abrir Epson Scan 2; si pide acceso a la red o confirmar el escáner, permítelo. Captura de Imagen también sirve como alternativa.'],
          it: ['Apri Impostazioni di Sistema › Privacy e sicurezza › Rete locale.', 'Attiva Epson Scan 2 ed Epson Scan 2 Utility (e ogni altra voce Epson).', "Riavvia Epson Scan 2; se chiede l'accesso alla rete o di confermare lo scanner, consenti. Anche Acquisizione Immagine funziona come ripiego."],
          ja: ['システム設定 › プライバシーとセキュリティ › ローカルネットワーク を開きます。', 'Epson Scan 2 と Epson Scan 2 Utility（ほかの Epson 項目も）をオンにします。', 'Epson Scan 2 を再度起動し、ネットワークへのアクセスやスキャナーの確認を求められたら許可します。代わりに「イメージキャプチャ」を使うこともできます。'],
          nl: ['Open Systeeminstellingen › Privacy en beveiliging › Lokaal netwerk.', 'Zet Epson Scan 2 en Epson Scan 2 Utility aan (en eventuele andere Epson-items).', 'Start Epson Scan 2 opnieuw; vraagt het om netwerktoegang of om de scanner te bevestigen, sta dat toe. Fotolader werkt ook als noodoplossing.'],
          pt: ['Abra Ajustes do Sistema › Privacidade e Segurança › Rede Local.', 'Ative o Epson Scan 2 e o Epson Scan 2 Utility (e qualquer outro item da Epson).', 'Abra o Epson Scan 2 de novo; se pedir acesso à rede ou para confirmar o scanner, permita. O Captura de Imagem também serve como alternativa.'],
          tr: ['Sistem Ayarları › Gizlilik ve Güvenlik › Yerel Ağ bölümünü aç.', 'Epson Scan 2 ve Epson Scan 2 Utility\'yi (ve diğer Epson kayıtlarını) aç.', 'Epson Scan 2\'yi yeniden başlat; ağ erişimi ya da tarayıcı onayı isterse izin ver. Görüntü Yakalama da yedek çözüm olarak çalışıyor.'],
        },
        source: { label: 'Apple Community', url: 'https://discussions.apple.com/thread/255894451' },
        reported: '2024-12',
      },
    ],
  },
];

export const run20261211dExtra: Record<string, Report[]> = {
  'canon-canoscan-lide-120': [
    {
      system: 'macos', status: 'broken',
      summary: {
        en: 'On macOS Sequoia 15 IJ Scan Utility2 stops with error 15,230,0 (scanner driver missing); Canon says the LiDE 120 is not supported on macOS 15 and the last supported version is macOS 13 Ventura.',
        de: 'Unter macOS Sequoia 15 bricht IJ Scan Utility2 mit Fehler 15,230,0 (Scannertreiber fehlt) ab; laut Canon wird der LiDE 120 unter macOS 15 nicht unterstützt, zuletzt unterstützt ist macOS 13 Ventura.',
        fr: "Sous macOS Sequoia 15, IJ Scan Utility2 s'arrête avec l'erreur 15,230,0 (pilote de scanner absent) ; Canon indique que le LiDE 120 n'est pas pris en charge sous macOS 15, la dernière version prise en charge étant macOS 13 Ventura.",
        es: 'En macOS Sequoia 15, IJ Scan Utility2 se detiene con el error 15,230,0 (falta el controlador del escáner); Canon dice que el LiDE 120 no es compatible con macOS 15 y que la última versión compatible es macOS 13 Ventura.',
        it: "Su macOS Sequoia 15 IJ Scan Utility2 si ferma con l'errore 15,230,0 (driver dello scanner mancante); Canon afferma che il LiDE 120 non è supportato su macOS 15 e che l'ultima versione supportata è macOS 13 Ventura.",
        ja: 'macOS Sequoia 15 では IJ Scan Utility2 がエラー 15,230,0（スキャナードライバーがない）で止まります。Canon によると LiDE 120 は macOS 15 非対応で、最後の対応バージョンは macOS 13 Ventura です。',
        nl: 'Onder macOS Sequoia 15 stopt IJ Scan Utility2 met fout 15,230,0 (scannerdriver ontbreekt); volgens Canon wordt de LiDE 120 niet ondersteund op macOS 15 en is macOS 13 Ventura de laatste ondersteunde versie.',
        pt: 'No macOS Sequoia 15, o IJ Scan Utility2 para com o erro 15,230,0 (driver do scanner ausente); a Canon diz que o LiDE 120 não é compatível com o macOS 15 e que a última versão suportada é o macOS 13 Ventura.',
        tr: 'macOS Sequoia 15\'te IJ Scan Utility2 15,230,0 hatasıyla (tarayıcı sürücüsü yok) duruyor; Canon LiDE 120\'nin macOS 15\'te desteklenmediğini, son desteklenen sürümün macOS 13 Ventura olduğunu söylüyor.',
      },
      source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Scanners/CanoScan-LiDE-120-Error-Code-15-230-0/m-p/521268' },
      reported: '2024-12',
    },
  ],
  'canon-canoscan-9000f': [
    {
      system: 'windows-11', status: 'workaround',
      summary: {
        en: "Canon offers no Windows 11 driver for the original 9000F; owners keep it running with the paid VueScan software, one reports an older Canon driver (\"8.1\") working, and Windows Fax and Scan only reached 600 dpi.",
        de: 'Canon bietet für den ursprünglichen 9000F keinen Windows-11-Treiber; Besitzer nutzen ihn mit der kostenpflichtigen Software VueScan weiter, einer meldet einen älteren Canon-Treiber („8.1“) als funktionierend, und Windows-Fax und -Scan schaffte nur 600 dpi.',
        fr: "Canon ne propose pas de pilote Windows 11 pour le 9000F d'origine ; les propriétaires continuent de l'utiliser avec le logiciel payant VueScan, l'un signale qu'un ancien pilote Canon (« 8.1 ») fonctionne, et Télécopie et numérisation Windows ne dépassait pas 600 dpi.",
        es: 'Canon no ofrece controlador de Windows 11 para el 9000F original; los usuarios lo siguen usando con el programa de pago VueScan, uno dice que un controlador antiguo de Canon («8.1») funciona, y Fax y Escáner de Windows solo llegó a 600 ppp.',
        it: 'Canon non offre un driver per Windows 11 per il 9000F originale; i proprietari continuano a usarlo con il software a pagamento VueScan, uno segnala che un vecchio driver Canon («8.1») funziona, e Fax e scanner di Windows arrivava solo a 600 dpi.',
        ja: 'Canon は初代 9000F 用の Windows 11 ドライバーを提供していません。所有者は有料ソフト VueScan で使い続けており、古い Canon ドライバー（「8.1」）で動いたという報告もあります。Windows FAX とスキャンでは 600 dpi までしか使えませんでした。',
        nl: 'Canon biedt geen Windows 11-driver voor de oorspronkelijke 9000F; eigenaren blijven hem gebruiken met de betaalde software VueScan, een meldt dat een oudere Canon-driver ("8.1") werkt, en Windows Faxen en scannen haalde maar 600 dpi.',
        pt: 'A Canon não oferece driver de Windows 11 para o 9000F original; os donos continuam usando-o com o software pago VueScan, um relata que um driver antigo da Canon ("8.1") funciona, e o Fax e Scanner do Windows só chegou a 600 dpi.',
        tr: 'Canon ilk 9000F için Windows 11 sürücüsü sunmuyor; kullanıcılar tarayıcıyı ücretli VueScan yazılımıyla kullanmaya devam ediyor, biri eski bir Canon sürücüsünün ("8.1") çalıştığını bildiriyor, Windows Faks ve Tarama ise en fazla 600 dpi\'ye ulaştı.',
      },
      steps: {
        en: ['Option 1: on Canon\'s 9000F support page, try the older driver one owner calls the "8.1" driver, which they report working on Windows 11 (another found the Windows 10 driver did not work).', 'Option 2: install VueScan (paid; the free trial adds a watermark) and scan through it.', 'Windows Fax and Scan can still do basic scans up to 600 dpi.'],
        de: ['Option 1: Probiere auf Canons Support-Seite des 9000F den älteren Treiber, den ein Besitzer „8.1“-Treiber nennt und der bei ihm unter Windows 11 läuft (bei einem anderen ging der Windows-10-Treiber nicht).', 'Option 2: Installiere VueScan (kostenpflichtig; die Testversion setzt ein Wasserzeichen) und scanne darüber.', 'Windows-Fax und -Scan schafft weiterhin einfache Scans bis 600 dpi.'],
        fr: ["Option 1 : sur la page d'assistance Canon du 9000F, essayez l'ancien pilote qu'un propriétaire appelle « pilote 8.1 » et qui fonctionne chez lui sous Windows 11 (pour un autre, le pilote Windows 10 n'a pas marché).", "Option 2 : installez VueScan (payant ; l'essai gratuit ajoute un filigrane) et numérisez avec.", 'Télécopie et numérisation Windows permet encore des numérisations simples jusqu\'à 600 dpi.'],
        es: ['Opción 1: en la página de soporte de Canon del 9000F, prueba el controlador antiguo que un usuario llama «controlador 8.1» y que le funciona en Windows 11 (a otro no le funcionó el de Windows 10).', 'Opción 2: instala VueScan (de pago; la prueba gratuita añade una marca de agua) y escanea con él.', 'Fax y Escáner de Windows sigue permitiendo escaneos básicos de hasta 600 ppp.'],
        it: ['Opzione 1: nella pagina di supporto Canon del 9000F prova il vecchio driver che un proprietario chiama «driver 8.1» e che a lui funziona su Windows 11 (a un altro il driver per Windows 10 non ha funzionato).', 'Opzione 2: installa VueScan (a pagamento; la prova gratuita aggiunge una filigrana) e scansiona con quello.', 'Fax e scanner di Windows consente ancora scansioni semplici fino a 600 dpi.'],
        ja: ['方法1：Canon の 9000F サポートページで、ある所有者が「8.1」ドライバーと呼ぶ古いドライバーを試します。その所有者の Windows 11 では動作しています（別の人は Windows 10 用ドライバーでは動きませんでした）。', '方法2：VueScan（有料。無料試用版は透かしが入ります）をインストールしてスキャンします。', 'Windows FAX とスキャンでも 600 dpi までの簡単なスキャンはできます。'],
        nl: ['Optie 1: probeer op Canons supportpagina van de 9000F de oudere driver die een eigenaar de "8.1"-driver noemt en die bij hem werkt op Windows 11 (bij een ander werkte de Windows 10-driver niet).', 'Optie 2: installeer VueScan (betaald; de gratis proefversie zet een watermerk) en scan daarmee.', 'Windows Faxen en scannen kan nog eenvoudige scans tot 600 dpi.'],
        pt: ['Opção 1: na página de suporte da Canon do 9000F, tente o driver antigo que um dono chama de "driver 8.1" e que funciona para ele no Windows 11 (para outro, o driver de Windows 10 não funcionou).', 'Opção 2: instale o VueScan (pago; o teste gratuito coloca marca-d\'água) e digitalize por ele.', 'O Fax e Scanner do Windows ainda faz digitalizações simples até 600 dpi.'],
        tr: ['Seçenek 1: Canon\'un 9000F destek sayfasında bir kullanıcının "8.1 sürücüsü" dediği eski sürücüyü dene; o kullanıcıda Windows 11\'de çalışıyor (başka birinde Windows 10 sürücüsü çalışmadı).', 'Seçenek 2: VueScan\'i kur (ücretli; ücretsiz deneme sürümü filigran ekler) ve onunla tara.', 'Windows Faks ve Tarama ile 600 dpi\'ye kadar basit taramalar hâlâ yapılabiliyor.'],
      },
      source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Scanners/CanoScan-9000F-and-Windows-11/m-p/553742' },
    },
  ],
};
