// Run 2026-12-15b: older Canon PIXMA all-in-ones on Windows 11 (MG6150, MG8120, MG5250, MX860, MP495),
// Epson Stylus Photo R300 and Perfection V500 / 3170 Photo on Windows 11,
// TASCAM US-4x4 / US-16x08, Zoom U-22, and the Xbox 360 Wireless Receiver.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';

const INKJET_AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const PHOTO_PRINTER: Localized<string> = { en: 'Photo inkjet printer', de: 'Foto-Tintenstrahldrucker', fr: "Imprimante photo à jet d'encre", es: 'Impresora fotográfica de inyección de tinta', it: "Stampante fotografica a getto d'inchiostro", ja: 'インクジェットフォトプリンター', nl: 'Foto-inkjetprinter', pt: 'Impressora fotográfica jato de tinta', tr: 'Mürekkep püskürtmeli fotoğraf yazıcısı' };
const FLATBED: Localized<string> = { en: 'Flatbed photo and film scanner', de: 'Flachbettscanner für Fotos und Film', fr: 'Scanner à plat photo et film', es: 'Escáner plano de fotos y película', it: 'Scanner piano per foto e pellicola', ja: '写真・フィルム対応フラットベッドスキャナー', nl: 'Flatbedscanner voor foto en film', pt: 'Scanner de mesa para fotos e filmes', tr: 'Fotoğraf ve film için düz yataklı tarayıcı' };
const RECEIVER: Localized<string> = { en: 'Wireless controller receiver (USB)', de: 'Funkempfänger für Controller (USB)', fr: 'Récepteur sans fil pour manette (USB)', es: 'Receptor inalámbrico para mandos (USB)', it: 'Ricevitore wireless per controller (USB)', ja: 'ワイヤレスコントローラー用レシーバー（USB）', nl: 'Draadloze controllerontvanger (USB)', pt: 'Receptor sem fio para controles (USB)', tr: 'Kablosuz oyun kolu alıcısı (USB)' };

// ---------------------------------------------------------------- Canon PIXMA, Windows 11

const mg6150W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `There is no Windows 11 driver, but the owner of an MG6150 got it printing over Wi-Fi on a Windows 11 laptop after wiping the failed setup and reinstalling Canon's Windows 10 driver from scratch; scanning is not mentioned.`,
    de: `Einen Windows-11-Treiber gibt es nicht, aber ein Besitzer brachte den MG6150 an einem Windows-11-Laptop per WLAN zum Drucken, nachdem er die fehlgeschlagene Einrichtung entfernt und Canons Windows-10-Treiber ganz neu installiert hatte; Scannen wird nicht erwähnt.`,
    fr: `Il n'existe pas de pilote Windows 11, mais un propriétaire a réussi à imprimer en Wi-Fi avec la MG6150 depuis un portable Windows 11 après avoir supprimé l'installation ratée et réinstallé entièrement le pilote Windows 10 de Canon ; la numérisation n'est pas évoquée.`,
    es: `No hay controlador para Windows 11, pero un propietario logró imprimir por Wi-Fi con la MG6150 desde un portátil con Windows 11 tras borrar la instalación fallida y reinstalar desde cero el controlador de Windows 10 de Canon; no se menciona el escaneo.`,
    it: `Non esiste un driver per Windows 11, ma un proprietario è riuscito a stampare via Wi-Fi con la MG6150 da un portatile Windows 11 dopo aver rimosso l'installazione fallita e reinstallato da zero il driver Canon per Windows 10; la scansione non è menzionata.`,
    ja: `Windows 11 用ドライバーはありませんが、あるユーザーは失敗したセットアップを削除し、Canon の Windows 10 用ドライバーを最初から入れ直すことで、Windows 11 ノートパソコンから MG6150 で Wi-Fi 印刷できるようになりました。スキャンについての記載はありません。`,
    nl: `Er is geen Windows 11-driver, maar een eigenaar kreeg de MG6150 via wifi aan het printen op een Windows 11-laptop door de mislukte installatie te verwijderen en Canons Windows 10-driver helemaal opnieuw te installeren; scannen wordt niet genoemd.`,
    pt: `Não há driver para Windows 11, mas um proprietário conseguiu imprimir por Wi-Fi com a MG6150 em um notebook com Windows 11 depois de apagar a instalação que falhou e reinstalar do zero o driver da Canon para Windows 10; a digitalização não é mencionada.`,
    tr: `Windows 11 sürücüsü yok; ancak bir kullanıcı başarısız kurulumu tamamen silip Canon'un Windows 10 sürücüsünü baştan kurunca MG6150 ile Windows 11 dizüstünden Wi-Fi üzerinden yazdırabildi. Taramadan söz edilmiyor.`,
  },
  steps: {
    en: ['Unplug the USB cable if you use one, and remove the printer under Devices and Printers.', 'Uninstall all Canon drivers and software, then restart.', `Run the Windows 10 (64-bit) driver from Canon's MG6150 support page and connect the printer only when the installer asks.`],
    de: ['USB-Kabel abziehen, falls verwendet, und den Drucker unter „Geräte und Drucker“ entfernen.', 'Alle Canon-Treiber und -Programme deinstallieren, dann neu starten.', 'Den Windows-10-Treiber (64 Bit) von Canons MG6150-Supportseite ausführen und den Drucker erst verbinden, wenn das Installationsprogramm dazu auffordert.'],
    fr: [`Débranchez le câble USB s'il y en a un et supprimez l'imprimante dans Périphériques et imprimantes.`, 'Désinstallez tous les pilotes et logiciels Canon, puis redémarrez.', `Lancez le pilote Windows 10 (64 bits) de la page d'assistance MG6150 de Canon et ne connectez l'imprimante que lorsque le programme le demande.`],
    es: ['Desconecta el cable USB si lo usas y quita la impresora en Dispositivos e impresoras.', 'Desinstala todos los controladores y programas de Canon y reinicia.', 'Ejecuta el controlador de Windows 10 (64 bits) de la página de soporte de la MG6150 de Canon y conecta la impresora solo cuando el instalador lo pida.'],
    it: ['Scollega il cavo USB, se lo usi, e rimuovi la stampante da Dispositivi e stampanti.', 'Disinstalla tutti i driver e i programmi Canon, poi riavvia.', `Avvia il driver per Windows 10 (64 bit) dalla pagina di supporto Canon della MG6150 e collega la stampante solo quando il programma lo richiede.`],
    ja: ['USB 接続の場合はケーブルを抜き、「デバイスとプリンター」からプリンターを削除します。', 'Canon のドライバーとソフトをすべてアンインストールし、再起動します。', 'Canon の MG6150 サポートページにある Windows 10（64 ビット）用ドライバーを実行し、指示が出てからプリンターを接続します。'],
    nl: ['Haal de USB-kabel los als je die gebruikt en verwijder de printer bij Apparaten en printers.', 'Verwijder alle Canon-drivers en -software en start opnieuw op.', 'Voer de Windows 10-driver (64-bits) van Canons MG6150-supportpagina uit en sluit de printer pas aan als het installatieprogramma erom vraagt.'],
    pt: ['Desconecte o cabo USB, se usar, e remova a impressora em Dispositivos e Impressoras.', 'Desinstale todos os drivers e programas da Canon e reinicie.', 'Execute o driver do Windows 10 (64 bits) da página de suporte da MG6150 da Canon e conecte a impressora só quando o instalador pedir.'],
    tr: [`USB kullanıyorsan kabloyu çıkar ve yazıcıyı Aygıtlar ve Yazıcılar'dan kaldır.`, 'Tüm Canon sürücülerini ve yazılımlarını kaldırıp bilgisayarı yeniden başlat.', `Canon'un MG6150 destek sayfasındaki Windows 10 (64 bit) sürücüsünü çalıştır; yazıcıyı ancak kurulum isteyince bağla.`],
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/Canon-MG6150-printer-won-t-run-on-new-Windows-11-laptop/td-p/446576' },
  reported: '2023-11',
};

const mg8120W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Canon does not support the MG8120 on Windows 11, but an MG8120B owner printed a test page after adding the printer by hand with the old driver and restarting; they added that it works "for now", and scanning is not covered.`,
    de: `Canon unterstützt den MG8120 unter Windows 11 nicht, aber ein MG8120B-Besitzer konnte eine Testseite drucken, nachdem er den Drucker mit dem alten Treiber von Hand hinzugefügt und neu gestartet hatte; er schränkt ein, es laufe „vorerst“, und Scannen wird nicht behandelt.`,
    fr: `Canon ne prend pas en charge la MG8120 sous Windows 11, mais un propriétaire de MG8120B a imprimé une page de test après avoir ajouté l'imprimante à la main avec l'ancien pilote et redémarré ; il précise que cela marche « pour l'instant », et la numérisation n'est pas abordée.`,
    es: `Canon no da soporte a la MG8120 en Windows 11, pero el dueño de una MG8120B imprimió una página de prueba tras añadir la impresora a mano con el controlador antiguo y reiniciar; matiza que funciona «por ahora», y no se habla del escaneo.`,
    it: `Canon non supporta la MG8120 su Windows 11, ma il proprietario di una MG8120B ha stampato una pagina di prova dopo aver aggiunto la stampante a mano con il vecchio driver e riavviato; precisa che funziona "per ora" e non parla della scansione.`,
    ja: `Canon は MG8120 を Windows 11 でサポートしていませんが、MG8120B のユーザーが旧ドライバーを使ってプリンターを手動で追加し、再起動したところ、テストページを印刷できました。本人は「今のところは」動いていると述べており、スキャンについての記載はありません。`,
    nl: `Canon ondersteunt de MG8120 niet op Windows 11, maar een eigenaar van een MG8120B kon een testpagina afdrukken na het handmatig toevoegen van de printer met de oude driver en een herstart; die zegt er wel bij dat het "voorlopig" werkt, en scannen komt niet aan bod.`,
    pt: `A Canon não dá suporte à MG8120 no Windows 11, mas o dono de uma MG8120B imprimiu uma página de teste depois de adicionar a impressora manualmente com o driver antigo e reiniciar; ele ressalva que funciona "por enquanto", e a digitalização não é abordada.`,
    tr: `Canon, MG8120'yi Windows 11'de desteklemiyor; ancak bir MG8120B sahibi yazıcıyı eski sürücüyle elle ekleyip bilgisayarı yeniden başlatınca test sayfası yazdırabildi. "Şimdilik" çalıştığını belirtiyor, taramadan söz etmiyor.`,
  },
  steps: {
    en: [`Download the newest driver from Canon's MG8120 support page.`, `Control Panel › Devices and Printers › Add a printer › "The printer that I want isn't listed" › add a local or network printer with manual settings.`, 'Pick the right port (USB or TCP/IP); if the model is not offered, use "Have Disk" and point to the Canon driver.', 'If printing gives an error, restart the PC and print a test page again.'],
    de: ['Den neuesten Treiber von Canons MG8120-Supportseite herunterladen.', 'Systemsteuerung › Geräte und Drucker › Drucker hinzufügen › „Der gewünschte Drucker ist nicht aufgeführt“ › lokalen oder Netzwerkdrucker mit manuellen Einstellungen hinzufügen.', 'Den passenden Anschluss (USB oder TCP/IP) wählen; fehlt das Modell, über „Datenträger“ den Canon-Treiber angeben.', 'Kommt beim Drucken ein Fehler, den PC neu starten und die Testseite erneut drucken.'],
    fr: [`Téléchargez le pilote le plus récent sur la page d'assistance MG8120 de Canon.`, `Panneau de configuration › Périphériques et imprimantes › Ajouter une imprimante › « L'imprimante que je veux n'est pas répertoriée » › ajout d'une imprimante locale ou réseau avec paramètres manuels.`, `Choisissez le bon port (USB ou TCP/IP) ; si le modèle n'apparaît pas, utilisez « Disque fourni » et indiquez le pilote Canon.`, `En cas d'erreur d'impression, redémarrez le PC et relancez la page de test.`],
    es: ['Descarga el controlador más reciente de la página de soporte de la MG8120 de Canon.', 'Panel de control › Dispositivos e impresoras › Agregar una impresora › «La impresora que quiero no está en la lista» › agregar una impresora local o de red con configuración manual.', 'Elige el puerto correcto (USB o TCP/IP); si no aparece el modelo, usa «Usar disco» e indica el controlador de Canon.', 'Si da error al imprimir, reinicia el PC y vuelve a imprimir la página de prueba.'],
    it: ['Scarica il driver più recente dalla pagina di supporto Canon della MG8120.', 'Pannello di controllo › Dispositivi e stampanti › Aggiungi stampante › "La stampante desiderata non è nell\'elenco" › aggiungi una stampante locale o di rete con impostazioni manuali.', 'Scegli la porta giusta (USB o TCP/IP); se il modello non compare, usa "Disco driver" e indica il driver Canon.', 'Se la stampa dà errore, riavvia il PC e stampa di nuovo la pagina di prova.'],
    ja: ['Canon の MG8120 サポートページから最新のドライバーをダウンロードします。', 'コントロールパネル › デバイスとプリンター › プリンターの追加 › 「プリンターが一覧にない場合」› 手動設定でローカルまたはネットワークプリンターを追加します。', '正しいポート（USB または TCP/IP）を選びます。機種が表示されない場合は「ディスク使用」で Canon のドライバーを指定します。', '印刷でエラーが出る場合は、パソコンを再起動してからテストページを印刷し直します。'],
    nl: ['Download de nieuwste driver van Canons MG8120-supportpagina.', 'Configuratiescherm › Apparaten en printers › Printer toevoegen › "De printer die ik wil gebruiken, staat niet in de lijst" › lokale of netwerkprinter met handmatige instellingen toevoegen.', 'Kies de juiste poort (USB of TCP/IP); staat het model er niet bij, gebruik dan "Bladeren" (Have Disk) en wijs de Canon-driver aan.', 'Geeft het printen een fout, start de pc dan opnieuw op en druk de testpagina nogmaals af.'],
    pt: ['Baixe o driver mais recente na página de suporte da MG8120 da Canon.', 'Painel de Controle › Dispositivos e Impressoras › Adicionar uma impressora › "A impressora que eu quero não está na lista" › adicionar impressora local ou de rede com configurações manuais.', 'Escolha a porta certa (USB ou TCP/IP); se o modelo não aparecer, use "Com Disco" e indique o driver da Canon.', 'Se a impressão der erro, reinicie o PC e imprima a página de teste de novo.'],
    tr: [`Canon'un MG8120 destek sayfasından en yeni sürücüyü indir.`, 'Denetim Masası › Aygıtlar ve Yazıcılar › Yazıcı ekle › "İstediğim yazıcı listelenmemiş" › el ile ayarlarla yerel veya ağ yazıcısı ekle.', `Doğru bağlantı noktasını (USB veya TCP/IP) seç; model listede yoksa "Disketi Var" ile Canon sürücüsünü göster.`, 'Yazdırma hata verirse bilgisayarı yeniden başlatıp test sayfasını tekrar yazdır.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/3859624/trouble-connecting-old-printer-to-new-pc' },
  reported: '2025-06',
};

const mg5250W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `One owner got a networked MG5250 printing again on Windows 11 by replacing the Canon network port with a standard LPR port; the printer must support LPR and have it switched on.`,
    de: `Ein Besitzer brachte seinen MG5250 im Netzwerk unter Windows 11 wieder zum Drucken, indem er den Canon-Netzwerkanschluss durch einen normalen LPR-Anschluss ersetzte; der Drucker muss LPR unterstützen und es muss eingeschaltet sein.`,
    fr: `Un propriétaire a de nouveau pu imprimer sous Windows 11 avec sa MG5250 en réseau en remplaçant le port réseau Canon par un port LPR standard ; l'imprimante doit prendre en charge LPR et l'option doit être activée.`,
    es: `Un propietario volvió a imprimir en Windows 11 con su MG5250 en red al sustituir el puerto de red de Canon por un puerto LPR estándar; la impresora debe admitir LPR y tenerlo activado.`,
    it: `Un proprietario è tornato a stampare su Windows 11 con la MG5250 in rete sostituendo la porta di rete Canon con una porta LPR standard; la stampante deve supportare LPR e averlo attivato.`,
    ja: `あるユーザーは、Canon のネットワークポートを標準の LPR ポートに置き換えることで、ネットワーク接続の MG5250 を Windows 11 で再び印刷できるようにしました。プリンターが LPR に対応し、有効になっている必要があります。`,
    nl: `Een eigenaar kreeg zijn MG5250 in het netwerk weer aan het printen op Windows 11 door de Canon-netwerkpoort te vervangen door een standaard LPR-poort; de printer moet LPR ondersteunen en het moet aanstaan.`,
    pt: `Um proprietário voltou a imprimir no Windows 11 com a MG5250 em rede ao trocar a porta de rede da Canon por uma porta LPR padrão; a impressora precisa ter suporte a LPR e ele deve estar ativado.`,
    tr: `Bir kullanıcı, Canon ağ bağlantı noktasını standart bir LPR bağlantı noktasıyla değiştirerek ağdaki MG5250'den Windows 11'de yeniden yazdırabildi; yazıcının LPR'yi desteklemesi ve bunun açık olması gerekiyor.`,
  },
  steps: {
    en: ['Check in the printer settings that LPR is enabled.', 'In Windows Features, turn on "LPD Print Service" and "LPR Port Monitor".', 'Open the printer properties in Printers & scanners › Ports and untick the Canon BJ Network port.', `Add an LPR port with the printer's IP address, tick it and apply.`],
    de: ['In den Druckereinstellungen prüfen, ob LPR aktiviert ist.', 'Unter „Windows-Features“ den LPD-Druckdienst und den LPR-Anschlussmonitor einschalten.', 'In „Drucker und Scanner“ die Druckereigenschaften › Anschlüsse öffnen und den Canon-BJ-Network-Anschluss abwählen.', 'Einen LPR-Anschluss mit der IP-Adresse des Druckers hinzufügen, anhaken und übernehmen.'],
    fr: [`Vérifiez dans les réglages de l'imprimante que LPR est activé.`, `Dans les fonctionnalités de Windows, activez le service d'impression LPD et le moniteur de port LPR.`, `Dans Imprimantes et scanners, ouvrez les propriétés de l'imprimante › Ports et décochez le port Canon BJ Network.`, `Ajoutez un port LPR avec l'adresse IP de l'imprimante, cochez-le et appliquez.`],
    es: ['Comprueba en los ajustes de la impresora que LPR está activado.', 'En las características de Windows, activa el servicio de impresión LPD y el monitor de puerto LPR.', 'En Impresoras y escáneres, abre las propiedades de la impresora › Puertos y desmarca el puerto Canon BJ Network.', 'Añade un puerto LPR con la dirección IP de la impresora, márcalo y aplica.'],
    it: ['Controlla nelle impostazioni della stampante che LPR sia attivo.', 'Nelle funzionalità Windows attiva il servizio di stampa LPD e il monitor porta LPR.', 'In Stampanti e scanner apri le proprietà della stampante › Porte e deseleziona la porta Canon BJ Network.', `Aggiungi una porta LPR con l'indirizzo IP della stampante, selezionala e applica.`],
    ja: ['プリンターの設定で LPR が有効になっていることを確認します。', '「Windows の機能」で「LPD 印刷サービス」と「LPR ポートモニター」を有効にします。', '「プリンターとスキャナー」でプリンターのプロパティ › ポート を開き、Canon BJ Network のポートのチェックを外します。', 'プリンターの IP アドレスで LPR ポートを追加し、チェックを入れて適用します。'],
    nl: ['Controleer in de printerinstellingen of LPR aanstaat.', 'Zet bij Windows-onderdelen de LPD-afdrukservice en de LPR-poortmonitor aan.', 'Open bij Printers en scanners de printereigenschappen › Poorten en vink de Canon BJ Network-poort uit.', 'Voeg een LPR-poort toe met het IP-adres van de printer, vink die aan en pas toe.'],
    pt: ['Confira nas configurações da impressora se o LPR está ativado.', 'Em Recursos do Windows, ative o serviço de impressão LPD e o monitor de porta LPR.', 'Em Impressoras e scanners, abra as propriedades da impressora › Portas e desmarque a porta Canon BJ Network.', 'Adicione uma porta LPR com o endereço IP da impressora, marque-a e aplique.'],
    tr: [`Yazıcı ayarlarında LPR'nin açık olduğunu kontrol et.`, `Windows özelliklerinden "LPD Print Service" ve "LPR Port Monitor" bileşenlerini aç.`, `Yazıcılar ve tarayıcılar'da yazıcı özellikleri › Bağlantı Noktaları'nı açıp Canon BJ Network bağlantı noktasının işaretini kaldır.`, 'Yazıcının IP adresiyle bir LPR bağlantı noktası ekle, işaretle ve uygula.'],
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/MG5220-Driver-is-unavailable/m-p/360907' },
  reported: '2023-09',
};

const mx860W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Canon has no Windows 11 driver for the MX860, yet one owner reports that its Windows 8.1 (x64) driver installs on Windows 11 and works over USB and Ethernet; another got past a "printer not detected" error by running the installer in compatibility mode.`,
    de: `Canon hat keinen Windows-11-Treiber für den MX860, doch laut einem Besitzer lässt sich der Windows-8.1-Treiber (x64) unter Windows 11 installieren und funktioniert per USB und Ethernet; ein anderer überwand die fehlende Druckererkennung, indem er das Installationsprogramm im Kompatibilitätsmodus startete.`,
    fr: `Canon n'a pas de pilote Windows 11 pour la MX860, mais un propriétaire indique que le pilote Windows 8.1 (x64) s'installe sous Windows 11 et fonctionne en USB comme en Ethernet ; un autre a résolu la non-détection de l'imprimante en lançant le programme d'installation en mode de compatibilité.`,
    es: `Canon no tiene controlador de Windows 11 para la MX860, pero un propietario cuenta que el de Windows 8.1 (x64) se instala en Windows 11 y funciona por USB y Ethernet; otro resolvió que no se detectara la impresora ejecutando el instalador en modo de compatibilidad.`,
    it: `Canon non ha un driver Windows 11 per la MX860, ma un proprietario riferisce che quello per Windows 8.1 (x64) si installa su Windows 11 e funziona via USB ed Ethernet; un altro ha risolto il mancato rilevamento della stampante avviando l'installazione in modalità compatibilità.`,
    ja: `Canon は MX860 の Windows 11 用ドライバーを提供していませんが、あるユーザーは Windows 8.1（x64）用ドライバーが Windows 11 にインストールでき、USB と有線 LAN の両方で動作したと報告しています。別のユーザーは、プリンターが検出されない問題をインストーラーの互換モード実行で解決しました。`,
    nl: `Canon heeft geen Windows 11-driver voor de MX860, maar volgens een eigenaar installeert de Windows 8.1-driver (x64) op Windows 11 en werkt die via USB en ethernet; een ander loste het niet vinden van de printer op door het installatieprogramma in compatibiliteitsmodus te starten.`,
    pt: `A Canon não tem driver de Windows 11 para a MX860, mas um proprietário relata que o de Windows 8.1 (x64) instala no Windows 11 e funciona por USB e Ethernet; outro resolveu a falha de detecção da impressora executando o instalador em modo de compatibilidade.`,
    tr: `Canon'un MX860 için Windows 11 sürücüsü yok; ancak bir kullanıcı Windows 8.1 (x64) sürücüsünün Windows 11'e kurulduğunu ve USB ile Ethernet üzerinden çalıştığını bildiriyor. Başka biri, yazıcının bulunamaması sorununu kurulumu uyumluluk modunda çalıştırarak aştı.`,
  },
  steps: {
    en: [`Download the Windows 8.1 (x64) driver from Canon's MX860 support page.`, 'Install it on Windows 11 and connect the printer by USB or Ethernet when asked.', 'If the printer is not detected, run the installer again in compatibility mode.'],
    de: ['Den Windows-8.1-Treiber (x64) von Canons MX860-Supportseite herunterladen.', 'Unter Windows 11 installieren und den Drucker auf Aufforderung per USB oder Ethernet verbinden.', 'Wird der Drucker nicht erkannt, das Installationsprogramm erneut im Kompatibilitätsmodus ausführen.'],
    fr: [`Téléchargez le pilote Windows 8.1 (x64) sur la page d'assistance MX860 de Canon.`, `Installez-le sous Windows 11 et connectez l'imprimante en USB ou Ethernet lorsque c'est demandé.`, `Si l'imprimante n'est pas détectée, relancez le programme d'installation en mode de compatibilité.`],
    es: ['Descarga el controlador de Windows 8.1 (x64) de la página de soporte de la MX860 de Canon.', 'Instálalo en Windows 11 y conecta la impresora por USB o Ethernet cuando se pida.', 'Si no se detecta la impresora, vuelve a ejecutar el instalador en modo de compatibilidad.'],
    it: ['Scarica il driver per Windows 8.1 (x64) dalla pagina di supporto Canon della MX860.', 'Installalo su Windows 11 e collega la stampante via USB o Ethernet quando richiesto.', `Se la stampante non viene rilevata, esegui di nuovo l'installazione in modalità compatibilità.`],
    ja: ['Canon の MX860 サポートページから Windows 8.1（x64）用ドライバーをダウンロードします。', 'Windows 11 にインストールし、指示が出たら USB または有線 LAN でプリンターを接続します。', 'プリンターが検出されない場合は、インストーラーを互換モードで実行し直します。'],
    nl: ['Download de Windows 8.1-driver (x64) van Canons MX860-supportpagina.', 'Installeer die op Windows 11 en sluit de printer via USB of ethernet aan als daarom wordt gevraagd.', 'Wordt de printer niet gevonden, voer het installatieprogramma dan opnieuw uit in compatibiliteitsmodus.'],
    pt: ['Baixe o driver do Windows 8.1 (x64) na página de suporte da MX860 da Canon.', 'Instale no Windows 11 e conecte a impressora por USB ou Ethernet quando for pedido.', 'Se a impressora não for detectada, execute o instalador de novo em modo de compatibilidade.'],
    tr: [`Canon'un MX860 destek sayfasından Windows 8.1 (x64) sürücüsünü indir.`, `Windows 11'e kur ve istendiğinde yazıcıyı USB veya Ethernet ile bağla.`, 'Yazıcı bulunamazsa kurulumu uyumluluk modunda yeniden çalıştır.'],
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/PIXMA-MX860-and-Windows-11/m-p/458420' },
  reported: '2023-06',
};

const mp495W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `After an upgrade from Windows 10 to 11 left the MP495 offline, one owner got it printing again by deleting it and adding it manually by IP address or hostname.`,
    de: `Nach dem Umstieg von Windows 10 auf 11 war der MP495 offline; ein Besitzer brachte ihn wieder zum Drucken, indem er ihn löschte und manuell per IP-Adresse oder Hostname hinzufügte.`,
    fr: `Après le passage de Windows 10 à 11, la MP495 restait hors ligne ; un propriétaire a pu réimprimer en la supprimant puis en l'ajoutant manuellement par adresse IP ou nom d'hôte.`,
    es: `Tras pasar de Windows 10 a 11 la MP495 quedó sin conexión; un propietario volvió a imprimir eliminándola y añadiéndola a mano por dirección IP o nombre de host.`,
    it: `Dopo il passaggio da Windows 10 a 11 la MP495 risultava offline; un proprietario è tornato a stampare eliminandola e aggiungendola a mano tramite indirizzo IP o nome host.`,
    ja: `Windows 10 から 11 へのアップグレード後に MP495 がオフラインになったユーザーが、プリンターを削除し、IP アドレスまたはホスト名で手動追加することで再び印刷できるようになりました。`,
    nl: `Na de overstap van Windows 10 naar 11 stond de MP495 offline; een eigenaar kreeg hem weer aan het printen door hem te verwijderen en handmatig via IP-adres of hostnaam toe te voegen.`,
    pt: `Depois da atualização do Windows 10 para o 11, a MP495 ficou offline; um proprietário voltou a imprimir removendo-a e adicionando-a manualmente por endereço IP ou nome do host.`,
    tr: `Windows 10'dan 11'e geçince MP495 çevrimdışı görünüyordu; bir kullanıcı yazıcıyı silip IP adresi veya ana bilgisayar adıyla elle ekleyerek yeniden yazdırabildi.`,
  },
  steps: {
    en: ['Delete the offline MP495 in Windows 11.', `Add a printer again and choose "Add manually".`, `Enter the printer's IP address or hostname and finish the setup.`],
    de: ['Den offline angezeigten MP495 in Windows 11 löschen.', 'Den Drucker neu hinzufügen und „Manuell hinzufügen“ wählen.', 'IP-Adresse oder Hostnamen des Druckers eingeben und die Einrichtung abschließen.'],
    fr: ['Supprimez la MP495 hors ligne dans Windows 11.', `Ajoutez de nouveau l'imprimante en choisissant « Ajouter manuellement ».`, `Saisissez l'adresse IP ou le nom d'hôte de l'imprimante et terminez l'installation.`],
    es: ['Elimina en Windows 11 la MP495 que aparece sin conexión.', 'Vuelve a agregar la impresora y elige «Agregar manualmente».', 'Introduce la dirección IP o el nombre de host de la impresora y termina la instalación.'],
    it: ['Elimina in Windows 11 la MP495 che risulta offline.', 'Aggiungi di nuovo la stampante e scegli "Aggiungi manualmente".', `Inserisci l'indirizzo IP o il nome host della stampante e completa l'installazione.`],
    ja: ['Windows 11 でオフラインになっている MP495 を削除します。', 'プリンターの追加をやり直し、「手動で追加」を選びます。', 'プリンターの IP アドレスまたはホスト名を入力し、設定を完了します。'],
    nl: ['Verwijder de offline MP495 in Windows 11.', 'Voeg de printer opnieuw toe en kies "Handmatig toevoegen".', 'Vul het IP-adres of de hostnaam van de printer in en rond de installatie af.'],
    pt: ['Remova no Windows 11 a MP495 que aparece offline.', 'Adicione a impressora de novo e escolha "Adicionar manualmente".', 'Digite o endereço IP ou o nome do host da impressora e conclua a instalação.'],
    tr: [`Windows 11'de çevrimdışı görünen MP495'i sil.`, 'Yazıcıyı yeniden ekle ve "El ile ekle" seçeneğini seç.', 'Yazıcının IP adresini veya ana bilgisayar adını girip kurulumu tamamla.'],
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/Canon-PIXMA-MP495-driver-cannot-be-installed-Windows-11/m-p/346398' },
  reported: '2021-12',
};

const mp495ScanW11: Report = {
  system: 'windows-11', status: 'partial',
  summary: {
    en: `Another owner found that after the upgrade to Windows 11 the MP495 still prints but its scanner no longer works, and the thread ends without a fix.`,
    de: `Bei einem anderen Besitzer druckt der MP495 nach dem Upgrade auf Windows 11 weiterhin, der Scanner funktioniert aber nicht mehr; der Thread endet ohne Lösung.`,
    fr: `Chez un autre propriétaire, la MP495 imprime toujours après le passage à Windows 11, mais le scanner ne fonctionne plus ; la discussion se termine sans solution.`,
    es: `A otro propietario la MP495 le sigue imprimiendo tras pasar a Windows 11, pero el escáner dejó de funcionar; el hilo termina sin solución.`,
    it: `A un altro proprietario, dopo il passaggio a Windows 11, la MP495 stampa ancora ma lo scanner non funziona più; la discussione si chiude senza soluzione.`,
    ja: `別のユーザーの環境では、Windows 11 へのアップグレード後も MP495 の印刷はできるものの、スキャナーが動作しなくなりました。スレッドは解決策のないまま終わっています。`,
    nl: `Bij een andere eigenaar print de MP495 na de upgrade naar Windows 11 nog wel, maar werkt de scanner niet meer; de discussie eindigt zonder oplossing.`,
    pt: `Para outro proprietário, a MP495 continua imprimindo após a atualização para o Windows 11, mas o scanner parou de funcionar; o tópico termina sem solução.`,
    tr: `Başka bir kullanıcıda MP495, Windows 11'e geçtikten sonra yazdırmaya devam ediyor ama tarayıcısı çalışmıyor; konu çözümsüz kapanmış.`,
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/3830663/my-canon-pixma-mp495-scanner-no-longer-works-with' },
  reported: '2022-03',
};

// ---------------------------------------------------------------- Epson, Windows 11

const r300W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Windows 11 has no entry of its own for the R300, but one user got it working by choosing the closely related Epson R320 from the Windows Update printer list.`,
    de: `Für den R300 gibt es unter Windows 11 keinen eigenen Eintrag, aber ein Nutzer brachte ihn zum Laufen, indem er in der Druckerliste von Windows Update den eng verwandten Epson R320 auswählte.`,
    fr: `Windows 11 ne propose pas la R300 elle-même, mais un utilisateur l'a fait fonctionner en choisissant l'Epson R320, modèle très proche, dans la liste d'imprimantes de Windows Update.`,
    es: `Windows 11 no ofrece la R300 como tal, pero un usuario la hizo funcionar eligiendo la Epson R320, un modelo muy parecido, en la lista de impresoras de Windows Update.`,
    it: `Windows 11 non propone la R300 in sé, ma un utente l'ha fatta funzionare scegliendo la Epson R320, modello molto simile, nell'elenco stampanti di Windows Update.`,
    ja: `Windows 11 には R300 自体の項目がありませんが、あるユーザーは Windows Update のプリンター一覧から近い機種の Epson R320 を選ぶことで動作させました。`,
    nl: `Windows 11 heeft geen eigen vermelding voor de R300, maar een gebruiker kreeg hem werkend door in de printerlijst van Windows Update de nauw verwante Epson R320 te kiezen.`,
    pt: `O Windows 11 não oferece a R300 em si, mas um usuário a fez funcionar escolhendo a Epson R320, modelo muito próximo, na lista de impressoras do Windows Update.`,
    tr: `Windows 11'de R300'ün kendi girdisi yok; ancak bir kullanıcı Windows Update yazıcı listesinden çok benzer model olan Epson R320'yi seçerek çalıştırdı.`,
  },
  steps: {
    en: ['Start adding the printer manually in Windows 11 until the driver list appears.', 'Click "Windows Update" and wait several minutes for the full list to load.', 'Choose the Epson R320 entry, not R300, and finish the setup.'],
    de: ['Den Drucker in Windows 11 manuell hinzufügen, bis die Treiberliste erscheint.', 'Auf „Windows Update“ klicken und einige Minuten warten, bis die vollständige Liste geladen ist.', 'Den Eintrag Epson R320 statt R300 wählen und die Einrichtung abschließen.'],
    fr: [`Ajoutez l'imprimante manuellement dans Windows 11 jusqu'à l'affichage de la liste des pilotes.`, 'Cliquez sur « Windows Update » et patientez quelques minutes, le temps que la liste complète se charge.', `Choisissez l'entrée Epson R320, et non R300, puis terminez l'installation.`],
    es: ['Añade la impresora manualmente en Windows 11 hasta llegar a la lista de controladores.', 'Haz clic en «Windows Update» y espera varios minutos a que cargue la lista completa.', 'Elige la entrada Epson R320, no R300, y termina la instalación.'],
    it: [`Aggiungi la stampante manualmente in Windows 11 finché non compare l'elenco dei driver.`, `Fai clic su "Windows Update" e attendi alcuni minuti che si carichi l'elenco completo.`, `Scegli la voce Epson R320, non R300, e completa l'installazione.`],
    ja: ['Windows 11 でプリンターの手動追加を進め、ドライバー一覧を表示します。', '「Windows Update」をクリックし、完全な一覧が読み込まれるまで数分待ちます。', 'R300 ではなく Epson R320 を選び、設定を完了します。'],
    nl: ['Voeg de printer in Windows 11 handmatig toe tot de driverlijst verschijnt.', 'Klik op "Windows Update" en wacht enkele minuten tot de volledige lijst is geladen.', 'Kies Epson R320, niet R300, en rond de installatie af.'],
    pt: ['Adicione a impressora manualmente no Windows 11 até aparecer a lista de drivers.', 'Clique em "Windows Update" e espere alguns minutos até a lista completa carregar.', 'Escolha a entrada Epson R320, não R300, e conclua a instalação.'],
    tr: [`Windows 11'de yazıcıyı elle eklemeye başla ve sürücü listesine kadar ilerle.`, `"Windows Update" düğmesine tıkla ve tam listenin yüklenmesi için birkaç dakika bekle.`, 'R300 değil, Epson R320 girdisini seçip kurulumu tamamla.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/7416331' },
  reported: '2024-02',
};

const v500W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Epson Scan is shaky with the V500 on Windows 11 (crashes, invisible buttons), but one owner ended up scanning well with the paid program VueScan, and another brought the missing buttons back by pressing Alt.`,
    de: `Epson Scan läuft mit dem V500 unter Windows 11 wackelig (Abstürze, unsichtbare Schaltflächen), aber ein Besitzer scannt inzwischen gut mit dem kostenpflichtigen Programm VueScan, und ein anderer holte die fehlenden Schaltflächen mit der Alt-Taste zurück.`,
    fr: `Epson Scan est capricieux avec le V500 sous Windows 11 (plantages, boutons invisibles), mais un propriétaire numérise finalement bien avec le logiciel payant VueScan, et un autre a fait réapparaître les boutons en appuyant sur Alt.`,
    es: `Epson Scan va inestable con el V500 en Windows 11 (cierres, botones invisibles), pero un propietario acabó escaneando bien con el programa de pago VueScan y otro recuperó los botones pulsando Alt.`,
    it: `Epson Scan è instabile con il V500 su Windows 11 (arresti anomali, pulsanti invisibili), ma un proprietario alla fine scansiona bene con il programma a pagamento VueScan e un altro ha fatto riapparire i pulsanti premendo Alt.`,
    ja: `Windows 11 では V500 の Epson Scan が不安定です（クラッシュやボタンの非表示）。ただし、あるユーザーは有料ソフトの VueScan で問題なくスキャンできるようになり、別のユーザーは Alt キーで消えたボタンを表示できました。`,
    nl: `Epson Scan is wankel met de V500 op Windows 11 (crashes, onzichtbare knoppen), maar een eigenaar scant uiteindelijk goed met het betaalde programma VueScan en een ander kreeg de knoppen terug door op Alt te drukken.`,
    pt: `O Epson Scan é instável com o V500 no Windows 11 (travamentos, botões invisíveis), mas um proprietário acabou digitalizando bem com o programa pago VueScan, e outro trouxe os botões de volta pressionando Alt.`,
    tr: `Epson Scan, V500 ile Windows 11'de sorunlu (çökmeler, görünmeyen düğmeler); ancak bir kullanıcı ücretli VueScan programıyla sorunsuz tarayabildi, bir diğeri de Alt tuşuna basarak kaybolan düğmeleri geri getirdi.`,
  },
  steps: {
    en: [`Install the latest Epson Scan for Windows 11 from Epson's V500 support page; it also contains the scanner driver.`, 'If buttons are missing in Epson Scan, press the Alt key.', 'If Epson Scan keeps crashing, try it in Windows 8 compatibility mode, or scan with VueScan instead.'],
    de: ['Das aktuelle Epson Scan für Windows 11 von Epsons V500-Supportseite installieren; es enthält auch den Scannertreiber.', 'Fehlen in Epson Scan Schaltflächen, die Alt-Taste drücken.', 'Stürzt Epson Scan weiter ab, den Windows-8-Kompatibilitätsmodus probieren oder stattdessen mit VueScan scannen.'],
    fr: [`Installez la dernière version d'Epson Scan pour Windows 11 depuis la page d'assistance V500 d'Epson ; elle contient aussi le pilote du scanner.`, 'Si des boutons manquent dans Epson Scan, appuyez sur la touche Alt.', 'Si Epson Scan continue de planter, essayez le mode de compatibilité Windows 8 ou numérisez avec VueScan.'],
    es: ['Instala la última versión de Epson Scan para Windows 11 desde la página de soporte del V500 de Epson; incluye también el controlador del escáner.', 'Si faltan botones en Epson Scan, pulsa la tecla Alt.', 'Si Epson Scan sigue cerrándose, prueba el modo de compatibilidad con Windows 8 o escanea con VueScan.'],
    it: [`Installa l'ultima versione di Epson Scan per Windows 11 dalla pagina di supporto Epson del V500; contiene anche il driver dello scanner.`, 'Se in Epson Scan mancano dei pulsanti, premi il tasto Alt.', 'Se Epson Scan continua a bloccarsi, prova la modalità compatibilità Windows 8 oppure scansiona con VueScan.'],
    ja: ['Epson の V500 サポートページから Windows 11 用の最新の Epson Scan をインストールします。スキャナードライバーも含まれています。', 'Epson Scan のボタンが表示されない場合は、Alt キーを押します。', 'Epson Scan のクラッシュが続く場合は、Windows 8 の互換モードを試すか、VueScan でスキャンします。'],
    nl: ['Installeer de nieuwste Epson Scan voor Windows 11 van Epsons V500-supportpagina; de scannerdriver zit er ook in.', 'Ontbreken er knoppen in Epson Scan, druk dan op de Alt-toets.', 'Blijft Epson Scan crashen, probeer dan de Windows 8-compatibiliteitsmodus of scan met VueScan.'],
    pt: ['Instale o Epson Scan mais recente para Windows 11 na página de suporte do V500 da Epson; ele também contém o driver do scanner.', 'Se faltarem botões no Epson Scan, pressione a tecla Alt.', 'Se o Epson Scan continuar travando, tente o modo de compatibilidade do Windows 8 ou digitalize com o VueScan.'],
    tr: [`Epson'un V500 destek sayfasından Windows 11 için en güncel Epson Scan'i kur; tarayıcı sürücüsü de içinde.`, `Epson Scan'de düğmeler görünmüyorsa Alt tuşuna bas.`, `Epson Scan çökmeye devam ederse Windows 8 uyumluluk modunu dene ya da VueScan ile tara.`],
  },
  source: { label: 'Photrio Forums', url: 'https://www.photrio.com/forum/threads/help-with-epson-v500-and-windows-11-home.208702' },
  reported: '2024-08',
};

const p3170W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Epson never released a Windows 11 driver for the 3170 Photo, but one owner reports that the Vista 64-bit driver plus the TWAIN driver from Epson's site work on Windows 10 and 11.`,
    de: `Epson hat für den 3170 Photo nie einen Windows-11-Treiber veröffentlicht, aber laut einem Besitzer funktionieren der 64-Bit-Treiber für Vista und der TWAIN-Treiber von Epsons Website unter Windows 10 und 11.`,
    fr: `Epson n'a jamais publié de pilote Windows 11 pour le 3170 Photo, mais un propriétaire signale que le pilote Vista 64 bits et le pilote TWAIN du site d'Epson fonctionnent sous Windows 10 et 11.`,
    es: `Epson nunca publicó un controlador de Windows 11 para el 3170 Photo, pero un propietario cuenta que el controlador de Vista de 64 bits junto con el TWAIN de la web de Epson funcionan en Windows 10 y 11.`,
    it: `Epson non ha mai pubblicato un driver Windows 11 per il 3170 Photo, ma un proprietario riferisce che il driver per Vista a 64 bit e il driver TWAIN del sito Epson funzionano su Windows 10 e 11.`,
    ja: `Epson は 3170 Photo の Windows 11 用ドライバーを公開していませんが、あるユーザーは Epson サイトの Vista 64 ビット用ドライバーと TWAIN ドライバーで Windows 10 と 11 の両方で動作すると報告しています。`,
    nl: `Epson heeft nooit een Windows 11-driver voor de 3170 Photo uitgebracht, maar volgens een eigenaar werken de 64-bits Vista-driver en de TWAIN-driver van Epsons site op Windows 10 en 11.`,
    pt: `A Epson nunca lançou um driver de Windows 11 para o 3170 Photo, mas um proprietário relata que o driver do Vista de 64 bits e o driver TWAIN do site da Epson funcionam no Windows 10 e 11.`,
    tr: `Epson, 3170 Photo için Windows 11 sürücüsü yayımlamadı; ancak bir kullanıcı Epson'un sitesindeki Vista 64 bit sürücüsü ile TWAIN sürücüsünün Windows 10 ve 11'de çalıştığını bildiriyor.`,
  },
  steps: {
    en: [`Open the Perfection 3170 Photo page on Epson's support site and select Windows Vista 64-bit.`, 'Download and install the scanner driver and the TWAIN driver.'],
    de: ['Die Seite des Perfection 3170 Photo auf Epsons Support-Website öffnen und Windows Vista 64-Bit auswählen.', 'Scannertreiber und TWAIN-Treiber herunterladen und installieren.'],
    fr: [`Ouvrez la page du Perfection 3170 Photo sur le site d'assistance Epson et sélectionnez Windows Vista 64 bits.`, 'Téléchargez et installez le pilote du scanner et le pilote TWAIN.'],
    es: ['Abre la página del Perfection 3170 Photo en el sitio de soporte de Epson y selecciona Windows Vista de 64 bits.', 'Descarga e instala el controlador del escáner y el controlador TWAIN.'],
    it: ['Apri la pagina del Perfection 3170 Photo sul sito di supporto Epson e seleziona Windows Vista a 64 bit.', 'Scarica e installa il driver dello scanner e il driver TWAIN.'],
    ja: ['Epson サポートサイトの Perfection 3170 Photo のページを開き、Windows Vista 64 ビットを選びます。', 'スキャナードライバーと TWAIN ドライバーをダウンロードしてインストールします。'],
    nl: ['Open de pagina van de Perfection 3170 Photo op Epsons supportsite en kies Windows Vista 64-bits.', 'Download en installeer de scannerdriver en de TWAIN-driver.'],
    pt: ['Abra a página do Perfection 3170 Photo no site de suporte da Epson e selecione Windows Vista 64 bits.', 'Baixe e instale o driver do scanner e o driver TWAIN.'],
    tr: ['Epson destek sitesinde Perfection 3170 Photo sayfasını aç ve Windows Vista 64 bit seç.', 'Tarayıcı sürücüsünü ve TWAIN sürücüsünü indirip kur.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/7307621' },
  reported: '2023-12',
};

// ---------------------------------------------------------------- TASCAM

const TASCAM_W11 = { label: 'TASCAM: Windows 11 version 25H2 compatibility', url: 'https://tascam.com/us/learn/detail/93068' };
const TASCAM_MAC27 = { label: 'TASCAM: macOS 27 Golden Gate compatibility', url: 'https://tascam.com/us/learn/detail/96181' };

const us4x4W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `TASCAM rates the US-4x4 as OK on Windows 11 25H2; if your DAW refuses to select its ASIO device, switch to "no driver" or another entry first and then back, TASCAM says.`,
    de: `TASCAM bewertet das US-4x4 unter Windows 11 25H2 mit „OK“; lässt sich das ASIO-Gerät in der DAW nicht auswählen, hilft laut TASCAM der Umweg über „kein Treiber“ oder einen anderen Eintrag.`,
    fr: `TASCAM indique « OK » pour l'US-4x4 sous Windows 11 25H2 ; si votre STAN refuse de sélectionner le périphérique ASIO, TASCAM conseille de passer d'abord par « aucun pilote » ou une autre entrée, puis de revenir.`,
    es: `TASCAM marca la US-4x4 como «OK» en Windows 11 25H2; si tu DAW no deja seleccionar el dispositivo ASIO, TASCAM aconseja pasar primero por «sin controlador» u otra opción y luego volver.`,
    it: `TASCAM indica la US-4x4 come "OK" su Windows 11 25H2; se la DAW non lascia selezionare il dispositivo ASIO, TASCAM consiglia di passare prima a "nessun driver" o a un'altra voce e poi tornare indietro.`,
    ja: `TASCAM は US-4x4 を Windows 11 25H2 で「OK」としています。DAW で ASIO デバイスを選択できない場合は、いったん「ドライバーなし」など別の項目に切り替えてから戻すよう案内しています。`,
    nl: `TASCAM geeft de US-4x4 een "OK" op Windows 11 25H2; laat je DAW het ASIO-apparaat niet kiezen, schakel dan volgens TASCAM eerst naar "geen driver" of een andere optie en daarna terug.`,
    pt: `A TASCAM marca a US-4x4 como "OK" no Windows 11 25H2; se a DAW não deixar selecionar o dispositivo ASIO, a TASCAM orienta passar primeiro por "sem driver" ou outra opção e depois voltar.`,
    tr: `TASCAM, US-4x4'ü Windows 11 25H2'de "OK" olarak gösteriyor; DAW'ın ASIO aygıtını seçtirmiyorsa TASCAM önce "sürücü yok" ya da başka bir seçeneğe geçip sonra geri dönmeni öneriyor.`,
  },
  source: TASCAM_W11,
  reported: '2025-12',
};

const us16x08W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `The 16-input US-16x08 is marked OK in TASCAM's Windows 11 25H2 compatibility list, with no model-specific caveats.`,
    de: `Das US-16x08 mit 16 Eingängen ist in TASCAMs Kompatibilitätsliste für Windows 11 25H2 mit „OK“ markiert, ohne modellspezifische Einschränkungen.`,
    fr: `L'US-16x08 à 16 entrées est notée « OK » dans la liste de compatibilité Windows 11 25H2 de TASCAM, sans réserve propre à ce modèle.`,
    es: `La US-16x08, de 16 entradas, figura como «OK» en la lista de compatibilidad con Windows 11 25H2 de TASCAM, sin advertencias específicas del modelo.`,
    it: `La US-16x08 a 16 ingressi è segnata "OK" nell'elenco di compatibilità Windows 11 25H2 di TASCAM, senza avvertenze specifiche per il modello.`,
    ja: `16 入力の US-16x08 は、TASCAM の Windows 11 25H2 対応リストで「OK」とされており、この機種固有の注意事項はありません。`,
    nl: `De US-16x08 met 16 ingangen staat op "OK" in TASCAMs compatibiliteitslijst voor Windows 11 25H2, zonder kanttekeningen voor dit model.`,
    pt: `A US-16x08, de 16 entradas, aparece como "OK" na lista de compatibilidade com o Windows 11 25H2 da TASCAM, sem ressalvas específicas do modelo.`,
    tr: `16 girişli US-16x08, TASCAM'ın Windows 11 25H2 uyumluluk listesinde modele özel bir uyarı olmadan "OK" olarak işaretli.`,
  },
  source: TASCAM_W11,
  reported: '2025-12',
};

function tascamMac27(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `TASCAM lists the ${model} as OK on macOS 27 Golden Gate with Apple silicon.`,
      de: `TASCAM führt das ${model} unter macOS 27 Golden Gate auf Apple Silicon mit „OK“.`,
      fr: `TASCAM indique « OK » pour l'${model} sous macOS 27 Golden Gate avec Apple silicon.`,
      es: `TASCAM indica la ${model} como «OK» en macOS 27 Golden Gate con Apple silicon.`,
      it: `TASCAM indica la ${model} come "OK" su macOS 27 Golden Gate con Apple silicon.`,
      ja: `TASCAM は ${model} を macOS 27 Golden Gate（Apple シリコン）で「OK」としています。`,
      nl: `TASCAM vermeldt de ${model} als "OK" op macOS 27 Golden Gate met Apple silicon.`,
      pt: `A TASCAM indica a ${model} como "OK" no macOS 27 Golden Gate com Apple silicon.`,
      tr: `TASCAM, ${model} modelini Apple silicon üzerinde macOS 27 Golden Gate ile "OK" olarak listeliyor.`,
    },
    source: TASCAM_MAC27,
    reported: '2026-12',
  };
}

// ---------------------------------------------------------------- Zoom U-22

const u22W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `Zoom's Windows 11 compatibility list marks the U-22 as compatible; the list dates from March 2022, so it does not name later Windows 11 versions.`,
    de: `Zooms Kompatibilitätsliste für Windows 11 führt das U-22 als kompatibel; sie stammt vom März 2022 und nennt daher keine späteren Windows-11-Versionen.`,
    fr: `La liste de compatibilité Windows 11 de Zoom indique l'U-22 comme compatible ; elle date de mars 2022 et ne cite donc pas les versions ultérieures de Windows 11.`,
    es: `La lista de compatibilidad con Windows 11 de Zoom marca la U-22 como compatible; es de marzo de 2022, así que no menciona versiones posteriores de Windows 11.`,
    it: `L'elenco di compatibilità Windows 11 di Zoom indica la U-22 come compatibile; risale a marzo 2022, quindi non cita le versioni successive di Windows 11.`,
    ja: `Zoom の Windows 11 対応リストでは U-22 は「対応」とされています。リストは 2022 年 3 月時点のもので、それ以降の Windows 11 のバージョンには触れていません。`,
    nl: `Zooms compatibiliteitslijst voor Windows 11 noemt de U-22 compatibel; de lijst is van maart 2022 en vermeldt dus geen latere Windows 11-versies.`,
    pt: `A lista de compatibilidade com o Windows 11 da Zoom marca a U-22 como compatível; ela é de março de 2022 e, portanto, não cita versões posteriores do Windows 11.`,
    tr: `Zoom'un Windows 11 uyumluluk listesi U-22'yi uyumlu gösteriyor; liste Mart 2022 tarihli olduğu için sonraki Windows 11 sürümlerinden söz etmiyor.`,
  },
  source: { label: 'Zoom: Windows 11 compatibility', url: 'https://zoomcorp.com/en/gb/news/Windows11/' },
  reported: '2022-03',
};

const u22Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: `Although the U-22 is discontinued, Zoom still lists it as compatible with macOS Tahoe on both Apple silicon and Intel Macs.`,
    de: `Obwohl das U-22 nicht mehr hergestellt wird, führt Zoom es weiterhin als kompatibel mit macOS Tahoe, auf Apple-Silicon- wie auf Intel-Macs.`,
    fr: `Bien que l'U-22 ne soit plus fabriquée, Zoom l'indique toujours comme compatible avec macOS Tahoe, sur Mac Apple silicon comme sur Mac Intel.`,
    es: `Aunque la U-22 está descatalogada, Zoom la sigue indicando como compatible con macOS Tahoe, tanto en Mac con Apple silicon como con Intel.`,
    it: `Anche se la U-22 è fuori produzione, Zoom la indica ancora come compatibile con macOS Tahoe, sia su Mac Apple silicon sia su Mac Intel.`,
    ja: `U-22 は生産終了品ですが、Zoom は Apple シリコン Mac・Intel Mac の両方で macOS Tahoe 対応としています。`,
    nl: `Hoewel de U-22 niet meer wordt gemaakt, noemt Zoom hem nog steeds compatibel met macOS Tahoe, op zowel Apple silicon- als Intel-Macs.`,
    pt: `Embora a U-22 tenha saído de linha, a Zoom ainda a indica como compatível com o macOS Tahoe, em Macs Apple silicon e Intel.`,
    tr: `U-22'nin üretimi bitmiş olsa da Zoom onu hem Apple silicon hem Intel Mac'lerde macOS Tahoe ile uyumlu göstermeyi sürdürüyor.`,
  },
  source: { label: 'Zoom: macOS Tahoe compatibility', url: 'https://zoomcorp.com/en/gb/news/macos_tahoe/' },
  reported: '2026-01',
};

// ---------------------------------------------------------------- Xbox 360 Wireless Receiver

const xbox360RxW11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `On a Windows 11 Insider Preview build the official receiver connected and controllers worked in games, but the player 1 light kept blinking; the user fixed that by turning off USB selective suspend.`,
    de: `Unter einem Insider-Preview-Build von Windows 11 verband sich der offizielle Empfänger und die Controller funktionierten in Spielen, doch die Leuchte für Spieler 1 blinkte dauernd; der Nutzer behob das, indem er das selektive USB-Energiesparen abschaltete.`,
    fr: `Sur une version Insider Preview de Windows 11, le récepteur officiel se connectait et les manettes fonctionnaient dans les jeux, mais le voyant du joueur 1 clignotait sans cesse ; l'utilisateur l'a corrigé en désactivant la suspension sélective USB.`,
    es: `En una compilación Insider Preview de Windows 11 el receptor oficial se conectaba y los mandos funcionaban en los juegos, pero la luz del jugador 1 no dejaba de parpadear; el usuario lo solucionó desactivando la suspensión selectiva de USB.`,
    it: `Su una build Insider Preview di Windows 11 il ricevitore ufficiale si collegava e i controller funzionavano nei giochi, ma la spia del giocatore 1 lampeggiava di continuo; l'utente ha risolto disattivando la sospensione selettiva USB.`,
    ja: `Windows 11 の Insider Preview ビルドで、純正レシーバーは接続されコントローラーもゲームで使えたものの、プレイヤー 1 のランプが点滅し続けました。このユーザーは「USB のセレクティブ サスペンド」を無効にして解決しています。`,
    nl: `Op een Insider Preview-build van Windows 11 maakte de officiële ontvanger verbinding en werkten de controllers in games, maar het lampje van speler 1 bleef knipperen; de gebruiker loste dat op door selectief onderbreken van USB uit te zetten.`,
    pt: `Em uma build Insider Preview do Windows 11, o receptor oficial conectava e os controles funcionavam nos jogos, mas a luz do jogador 1 não parava de piscar; o usuário resolveu desativando a suspensão seletiva USB.`,
    tr: `Windows 11'in bir Insider Preview sürümünde resmi alıcı bağlanıyor ve kollar oyunlarda çalışıyordu, ancak 1. oyuncu ışığı sürekli yanıp sönüyordu; kullanıcı bunu USB seçmeli askıya alma özelliğini kapatarak çözdü.`,
  },
  steps: {
    en: ['Open the advanced settings of your Windows power plan.', 'Under USB settings, set "USB selective suspend" to Disabled.', 'Restart the PC; the light should now stay solid.'],
    de: ['Die erweiterten Einstellungen des Windows-Energiesparplans öffnen.', 'Unter „USB-Einstellungen“ das selektive USB-Energiesparen deaktivieren.', 'Den PC neu starten; die Leuchte sollte nun dauerhaft leuchten.'],
    fr: [`Ouvrez les paramètres avancés du mode de gestion de l'alimentation de Windows.`, 'Dans les paramètres USB, désactivez la suspension sélective USB.', 'Redémarrez le PC ; le voyant devrait rester fixe.'],
    es: ['Abre la configuración avanzada del plan de energía de Windows.', 'En la configuración de USB, desactiva la suspensión selectiva de USB.', 'Reinicia el PC; la luz debería quedarse fija.'],
    it: ['Apri le impostazioni avanzate della combinazione per il risparmio di energia di Windows.', 'Nelle impostazioni USB disattiva la sospensione selettiva USB.', 'Riavvia il PC; la spia dovrebbe restare fissa.'],
    ja: ['Windows の電源プランの詳細設定を開きます。', '「USB 設定」で USB のセレクティブ サスペンドを「無効」にします。', 'パソコンを再起動します。ランプが点灯したままになるはずです。'],
    nl: ['Open de geavanceerde instellingen van je Windows-energiebeheerschema.', 'Schakel bij de USB-instellingen selectief onderbreken van USB uit.', 'Start de pc opnieuw op; het lampje hoort nu te blijven branden.'],
    pt: ['Abra as configurações avançadas do plano de energia do Windows.', 'Nas configurações USB, desative a suspensão seletiva USB.', 'Reinicie o PC; a luz deve ficar acesa sem piscar.'],
    tr: ['Windows güç planının gelişmiş ayarlarını aç.', 'USB ayarları altında USB seçmeli askıya alma ayarını devre dışı bırak.', 'Bilgisayarı yeniden başlat; ışık artık sabit yanmalı.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/5947845/xbox-360-controllers-not-working-on-windows-11' },
  reported: '2026-09',
};

// ---------------------------------------------------------------- Run

export const run20261215b: Device[] = [
  { slug: 'canon-pixma-mg6150', type: 'printers', brand: 'Canon', model: 'PIXMA MG6150', kind: INKJET_AIO, reports: [mg6150W11] },
  { slug: 'canon-pixma-mg8120', type: 'printers', brand: 'Canon', model: 'PIXMA MG8120', kind: INKJET_AIO, reports: [mg8120W11] },
  { slug: 'canon-pixma-mg5250', type: 'printers', brand: 'Canon', model: 'PIXMA MG5250', kind: INKJET_AIO, reports: [mg5250W11] },
  { slug: 'canon-pixma-mx860', type: 'printers', brand: 'Canon', model: 'PIXMA MX860', kind: INKJET_AIO, reports: [mx860W11] },
  { slug: 'canon-pixma-mp495', type: 'printers', brand: 'Canon', model: 'PIXMA MP495', kind: INKJET_AIO, reports: [mp495W11, mp495ScanW11] },
  { slug: 'epson-stylus-photo-r300', type: 'printers', brand: 'Epson', model: 'Stylus Photo R300', kind: PHOTO_PRINTER, reports: [r300W11] },
  { slug: 'epson-perfection-v500-photo', type: 'scanners', brand: 'Epson', model: 'Perfection V500 Photo', kind: FLATBED, reports: [v500W11] },
  { slug: 'epson-perfection-3170-photo', type: 'scanners', brand: 'Epson', model: 'Perfection 3170 Photo', kind: FLATBED, reports: [p3170W11] },
  { slug: 'tascam-us-4x4', type: 'audio', brand: 'TASCAM', model: 'US-4x4', kind: AUDIO_KIND, reports: [us4x4W11, tascamMac27('US-4x4')] },
  { slug: 'tascam-us-16x08', type: 'audio', brand: 'TASCAM', model: 'US-16x08', kind: AUDIO_KIND, reports: [us16x08W11, tascamMac27('US-16x08')] },
  { slug: 'zoom-u-22', type: 'audio', brand: 'Zoom', model: 'U-22', kind: AUDIO_KIND, reports: [u22W11, u22Mac] },
  { slug: 'microsoft-xbox-360-wireless-receiver', type: 'controllers', brand: 'Microsoft', model: 'Xbox 360 Wireless Receiver', kind: RECEIVER, reports: [xbox360RxW11] },
];

export const run20261215bExtra: Record<string, Report[]> = {};
