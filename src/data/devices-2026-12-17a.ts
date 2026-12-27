// Run 2026-12-17a: Canon PIXMA MX892 / imageCLASS MF3010, HP Photosmart C5280, Epson Perfection V30, Brother HL-2130 / HL-3170CDW / MFC-7860DW,
// Logitech C170, Roland STUDIO-CAPTURE / TRI-CAPTURE, BOSS KATANA-50 MkII, Focusrite Clarett Thunderbolt.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND } from './devices-2026-12-13b';
import { COLOR_LED, LASER } from './devices-2026-12-15a';
import { INKJET_AIO, LASER_AIO, brotherW11 } from './devices-2026-12-16b';

const PHOTO_SCANNER: Localized<string> = { en: 'Flatbed photo scanner', de: 'Flachbett-Fotoscanner', fr: 'Scanner photo à plat', es: 'Escáner fotográfico plano', it: 'Scanner fotografico piano', ja: 'フラットベッドフォトスキャナー', nl: 'Flatbed-fotoscanner', pt: 'Scanner fotográfico de mesa', tr: 'Düz yataklı fotoğraf tarayıcı' };
const THUNDERBOLT_AUDIO: Localized<string> = { en: 'Thunderbolt audio interface', de: 'Thunderbolt-Audiointerface', fr: 'Interface audio Thunderbolt', es: 'Interfaz de audio Thunderbolt', it: 'Interfaccia audio Thunderbolt', ja: 'Thunderbolt オーディオインターフェース', nl: 'Thunderbolt-audio-interface', pt: 'Interface de áudio Thunderbolt', tr: 'Thunderbolt ses kartı' };
export const GUITAR_AMP: Localized<string> = { en: 'Guitar amp with USB audio', de: 'Gitarrenverstärker mit USB-Audio', fr: 'Ampli guitare avec audio USB', es: 'Amplificador de guitarra con audio USB', it: 'Amplificatore per chitarra con audio USB', ja: 'USB オーディオ対応ギターアンプ', nl: 'Gitaarversterker met USB-audio', pt: 'Amplificador de guitarra com áudio USB', tr: 'USB ses destekli gitar amfisi' };

// ---------------------------------------------------------------- Printers and scanners, Windows 11

const mx892W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `In a Canon Community thread about the MX892 on Windows 11, one user reports that Canon's Windows 10 driver package works perfectly; another was still stuck on a "driver not available" message in February 2026.`,
    de: `In einem Canon-Community-Thread zum MX892 unter Windows 11 berichtet ein Nutzer, dass Canons Treiberpaket für Windows 10 einwandfrei läuft; ein anderer kam im Februar 2026 nicht über die Meldung „Treiber nicht verfügbar“ hinaus.`,
    fr: `Dans un fil de la communauté Canon sur la MX892 sous Windows 11, un utilisateur indique que les pilotes Windows 10 de Canon fonctionnent parfaitement ; un autre restait bloqué en février 2026 sur un message de pilote indisponible.`,
    es: `En un hilo de la comunidad de Canon sobre la MX892 en Windows 11, un usuario cuenta que el paquete de controladores de Canon para Windows 10 funciona a la perfección; otro seguía atascado en febrero de 2026 con un aviso de controlador no disponible.`,
    it: `In una discussione della community Canon sulla MX892 con Windows 11, un utente riferisce che il pacchetto driver Canon per Windows 10 funziona perfettamente; un altro a febbraio 2026 era ancora bloccato da un messaggio di driver non disponibile.`,
    ja: `Windows 11 での MX892 に関する Canon コミュニティのスレッドで、Canon の Windows 10 用ドライバーで問題なく動いたとの報告があります。一方、2026 年 2 月に「ドライバーが利用できない」という表示で止まったままの人もいます。`,
    nl: `In een Canon Community-thread over de MX892 op Windows 11 meldt een gebruiker dat Canons driverpakket voor Windows 10 prima werkt; een ander liep in februari 2026 nog vast op de melding dat de driver niet beschikbaar was.`,
    pt: `Em um tópico da comunidade Canon sobre a MX892 no Windows 11, um usuário relata que o pacote de drivers da Canon para Windows 10 funciona perfeitamente; outro ainda estava travado em fevereiro de 2026 em um aviso de driver indisponível.`,
    tr: `Canon Community'de MX892'nin Windows 11'de kullanımıyla ilgili başlıkta bir kullanıcı, Canon'un Windows 10 sürücü paketinin sorunsuz çalıştığını yazıyor; bir başkası ise Şubat 2026'da hâlâ "sürücü kullanılamıyor" uyarısına takılıyordu.`,
  },
  steps: {
    en: [`Open Canon's support page for the PIXMA MX892.`, 'Set the operating system to Windows 10 and download the driver package.', 'Run the installer; copying the driver folder over from an old PC does not work.'],
    de: ['Canons Supportseite für den PIXMA MX892 öffnen.', 'Als Betriebssystem Windows 10 wählen und das Treiberpaket herunterladen.', 'Das Installationsprogramm ausführen; den Treiberordner vom alten PC zu kopieren funktioniert nicht.'],
    fr: [`Ouvrez la page d'assistance Canon de la PIXMA MX892.`, `Choisissez Windows 10 comme système et téléchargez le pack de pilotes.`, `Lancez l'installation ; copier le dossier du pilote depuis un ancien PC ne fonctionne pas.`],
    es: ['Abre la página de soporte de Canon de la PIXMA MX892.', 'Elige Windows 10 como sistema operativo y descarga el paquete de controladores.', 'Ejecuta el instalador; copiar la carpeta del controlador desde un PC antiguo no sirve.'],
    it: ['Apri la pagina di supporto Canon della PIXMA MX892.', 'Seleziona Windows 10 come sistema operativo e scarica il pacchetto driver.', 'Avvia il programma di installazione; copiare la cartella del driver da un vecchio PC non funziona.'],
    ja: ['Canon の PIXMA MX892 サポートページを開きます。', 'OS に Windows 10 を選び、ドライバーパッケージをダウンロードします。', 'インストーラーを実行します。古い PC からドライバーのフォルダーをコピーする方法では動きません。'],
    nl: ['Open Canons supportpagina voor de PIXMA MX892.', 'Kies Windows 10 als besturingssysteem en download het driverpakket.', 'Voer het installatieprogramma uit; de drivermap van een oude pc kopiëren werkt niet.'],
    pt: ['Abra a página de suporte da Canon da PIXMA MX892.', 'Escolha Windows 10 como sistema operacional e baixe o pacote de drivers.', 'Execute o instalador; copiar a pasta do driver de um PC antigo não funciona.'],
    tr: [`Canon'un PIXMA MX892 destek sayfasını aç.`, 'İşletim sistemi olarak Windows 10 seçip sürücü paketini indir.', 'Kurulumu çalıştır; sürücü klasörünü eski bilgisayardan kopyalamak işe yaramıyor.'],
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/PIXMA-MX892-Windows-11-Drivers-Needed/m-p/405614' },
  reported: '2024-09',
};

const mf3010W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `A new Windows 11 PC would not find the MF3010 until its owner unplugged the USB cable, unpacked Canon's driver again and only then reconnected the printer; the post does not say whether scanning was tested.`,
    de: `Ein neuer Windows-11-PC fand den MF3010 erst, als der Besitzer das USB-Kabel abzog, Canons Treiber erneut entpackte und den Drucker danach wieder anschloss; ob das Scannen getestet wurde, geht aus dem Beitrag nicht hervor.`,
    fr: `Un PC neuf sous Windows 11 ne trouvait pas la MF3010 jusqu'à ce que son propriétaire débranche le câble USB, décompresse à nouveau le pilote Canon puis rebranche l'imprimante ; le message ne précise pas si la numérisation a été testée.`,
    es: `Un PC nuevo con Windows 11 no encontraba la MF3010 hasta que su dueño desconectó el cable USB, descomprimió de nuevo el controlador de Canon y volvió a conectarla; el mensaje no aclara si probó el escáner.`,
    it: `Un PC nuovo con Windows 11 non trovava la MF3010 finché il proprietario non ha scollegato il cavo USB, estratto di nuovo il driver Canon e ricollegato la stampante; il messaggio non dice se la scansione sia stata provata.`,
    ja: `新しい Windows 11 PC で MF3010 が見つからなかったものの、USB ケーブルを抜き、Canon のドライバーを解凍し直してから再接続すると認識されたとのことです。スキャンを試したかどうかは書かれていません。`,
    nl: `Een nieuwe Windows 11-pc vond de MF3010 pas nadat de eigenaar de USB-kabel had losgekoppeld, Canons driver opnieuw had uitgepakt en de printer daarna weer had aangesloten; of scannen is getest, staat er niet bij.`,
    pt: `Um PC novo com Windows 11 só encontrou a MF3010 depois que o dono desconectou o cabo USB, descompactou de novo o driver da Canon e reconectou a impressora; a mensagem não diz se a digitalização foi testada.`,
    tr: `Yeni bir Windows 11 bilgisayar MF3010'u ancak sahibi USB kablosunu çıkarıp Canon sürücüsünü yeniden açtıktan ve kabloyu tekrar taktıktan sonra gördü; taramanın denenip denenmediği yazılmamış.`,
  },
  steps: {
    en: ['Unplug the USB cable and remove any existing Canon MF3010 entry under Settings › Bluetooth & devices › Printers & scanners.', `Download the MF3010 driver from Canon's support site, unpack it and run the setup with the cable still unplugged.`, 'Plug the printer directly into the PC (no hub) and switch it on.'],
    de: ['USB-Kabel abziehen und vorhandene Canon-MF3010-Einträge unter Einstellungen › Bluetooth und Geräte › Drucker und Scanner entfernen.', 'Den MF3010-Treiber von Canons Supportseite laden, entpacken und das Setup bei abgezogenem Kabel ausführen.', 'Den Drucker direkt am PC (ohne Hub) anschließen und einschalten.'],
    fr: [`Débranchez le câble USB et supprimez toute entrée Canon MF3010 dans Paramètres › Bluetooth et appareils › Imprimantes et scanners.`, `Téléchargez le pilote MF3010 sur le site d'assistance Canon, décompressez-le et lancez l'installation, câble toujours débranché.`, `Branchez l'imprimante directement sur le PC (sans hub) et allumez-la.`],
    es: ['Desconecta el cable USB y elimina cualquier entrada de la Canon MF3010 en Configuración › Bluetooth y dispositivos › Impresoras y escáneres.', 'Descarga el controlador de la MF3010 de la web de soporte de Canon, descomprímelo e instálalo con el cable aún desconectado.', 'Conecta la impresora directamente al PC (sin hub) y enciéndela.'],
    it: ['Scollega il cavo USB e rimuovi eventuali voci Canon MF3010 in Impostazioni › Bluetooth e dispositivi › Stampanti e scanner.', 'Scarica il driver della MF3010 dal sito di supporto Canon, estrailo e avvia il setup con il cavo ancora scollegato.', 'Collega la stampante direttamente al PC (senza hub) e accendila.'],
    ja: ['USB ケーブルを抜き、設定 › Bluetooth とデバイス › プリンターとスキャナーに残っている Canon MF3010 の項目を削除します。', 'Canon のサポートサイトから MF3010 のドライバーをダウンロードして解凍し、ケーブルを抜いたままセットアップを実行します。', 'プリンターをハブを使わず PC に直接つなぎ、電源を入れます。'],
    nl: ['Koppel de USB-kabel los en verwijder bestaande Canon MF3010-vermeldingen onder Instellingen › Bluetooth en apparaten › Printers en scanners.', 'Download de MF3010-driver van Canons supportsite, pak hem uit en voer de installatie uit terwijl de kabel los blijft.', 'Sluit de printer rechtstreeks op de pc aan (geen hub) en zet hem aan.'],
    pt: ['Desconecte o cabo USB e remova qualquer entrada da Canon MF3010 em Configurações › Bluetooth e dispositivos › Impressoras e scanners.', 'Baixe o driver da MF3010 no site de suporte da Canon, descompacte-o e execute a instalação com o cabo ainda desconectado.', 'Ligue a impressora diretamente ao PC (sem hub) e ligue-a na energia.'],
    tr: [`USB kablosunu çıkar ve Ayarlar › Bluetooth ve cihazlar › Yazıcılar ve tarayıcılar altındaki Canon MF3010 kayıtlarını kaldır.`, `MF3010 sürücüsünü Canon'un destek sitesinden indir, arşivi aç ve kablo takılı değilken kurulumu çalıştır.`, 'Yazıcıyı çoklayıcı kullanmadan doğrudan bilgisayara tak ve aç.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/5547614/trying-to-get-printer-to-work-in-windows-11' },
  reported: '2025-09',
};

const c5280W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Windows 11 could add the C5280 but offered no software for scanning; the owner then installed HP's Windows 10 package for this model and confirmed that it works on Windows 11 as well.`,
    de: `Windows 11 konnte den C5280 zwar hinzufügen, bot aber keine Software zum Scannen; die Besitzerin installierte daraufhin HPs Windows-10-Paket für dieses Modell und bestätigte, dass es auch unter Windows 11 läuft.`,
    fr: `Windows 11 ajoutait bien la C5280 mais sans logiciel pour numériser ; sa propriétaire a alors installé le pack HP pour Windows 10 de ce modèle et confirmé qu'il fonctionne aussi sous Windows 11.`,
    es: `Windows 11 podía agregar la C5280, pero sin software para escanear; su dueña instaló entonces el paquete de HP para Windows 10 de este modelo y confirmó que también funciona en Windows 11.`,
    it: `Windows 11 riusciva ad aggiungere la C5280 ma senza software per la scansione; la proprietaria ha quindi installato il pacchetto HP per Windows 10 di questo modello e ha confermato che funziona anche su Windows 11.`,
    ja: `Windows 11 に C5280 を追加はできたもののスキャン用ソフトがなく、所有者が HP のこの機種用 Windows 10 パッケージを入れたところ、Windows 11 でも動作したと報告しています。`,
    nl: `Windows 11 kon de C5280 wel toevoegen, maar zonder software om te scannen; de eigenaar installeerde daarop HP's Windows 10-pakket voor dit model en bevestigde dat het ook op Windows 11 werkt.`,
    pt: `O Windows 11 conseguia adicionar a C5280, mas sem software para digitalizar; a dona instalou então o pacote da HP para Windows 10 deste modelo e confirmou que ele também funciona no Windows 11.`,
    tr: `Windows 11 C5280'i ekleyebiliyor ama tarama için yazılım sunmuyordu; sahibi HP'nin bu model için Windows 10 paketini kurdu ve Windows 11'de de çalıştığını doğruladı.`,
  },
  steps: {
    en: [`Look up the Photosmart C5280 on HP's support site and choose Windows 10 if Windows 11 is not offered.`, 'Download the full software and driver package and install it.', `Keep a copy of the installer; the thread's later posts show how hard it can be to find again.`],
    de: ['Den Photosmart C5280 auf HPs Supportseite suchen und Windows 10 wählen, falls Windows 11 nicht angeboten wird.', 'Das vollständige Software- und Treiberpaket herunterladen und installieren.', 'Das Installationsprogramm sichern; die späteren Beiträge im Thread zeigen, wie schwer es wiederzufinden sein kann.'],
    fr: [`Cherchez la Photosmart C5280 sur le site d'assistance HP et choisissez Windows 10 si Windows 11 n'est pas proposé.`, 'Téléchargez le pack complet logiciels et pilotes, puis installez-le.', `Conservez une copie de l'installateur : la suite du fil montre qu'il peut être difficile à retrouver.`],
    es: ['Busca la Photosmart C5280 en la web de soporte de HP y elige Windows 10 si no aparece Windows 11.', 'Descarga el paquete completo de software y controladores e instálalo.', 'Guarda una copia del instalador; los mensajes posteriores del hilo muestran lo difícil que puede ser volver a encontrarlo.'],
    it: ['Cerca la Photosmart C5280 sul sito di supporto HP e scegli Windows 10 se Windows 11 non è disponibile.', 'Scarica il pacchetto completo di software e driver e installalo.', 'Conserva una copia del programma di installazione: i messaggi successivi mostrano quanto possa essere difficile ritrovarlo.'],
    ja: ['HP のサポートサイトで Photosmart C5280 を探し、Windows 11 が選べない場合は Windows 10 を選びます。', 'ソフトウェアとドライバーの完全版パッケージをダウンロードしてインストールします。', 'インストーラーは保存しておきましょう。スレッドの後半を見ると、再び入手するのに苦労することがあります。'],
    nl: [`Zoek de Photosmart C5280 op HP's supportsite en kies Windows 10 als Windows 11 niet wordt aangeboden.`, 'Download het volledige software- en driverpakket en installeer het.', 'Bewaar een kopie van het installatiebestand; latere berichten laten zien hoe lastig het terug te vinden kan zijn.'],
    pt: ['Procure a Photosmart C5280 no site de suporte da HP e escolha Windows 10 se o Windows 11 não aparecer.', 'Baixe o pacote completo de software e drivers e instale-o.', 'Guarde uma cópia do instalador; as mensagens seguintes do tópico mostram como pode ser difícil encontrá-lo de novo.'],
    tr: [`HP'nin destek sitesinde Photosmart C5280'i ara; Windows 11 seçeneği yoksa Windows 10'u seç.`, 'Tam yazılım ve sürücü paketini indirip kur.', 'Kurulum dosyasının bir kopyasını sakla; başlığın devamı, tekrar bulmanın zor olabildiğini gösteriyor.'],
  },
  source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printers-Archive-Read-Only/Printer-HP-Photosmart-C5280-All-in-One-scanner-windows-11/td-p/8286395' },
  reported: '2022-01',
};

const v30W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `When EPSON Scan stopped opening on Windows 11, a V30 owner got it back by reinstalling version 3.50 in Windows 7 compatibility mode and restarting the Windows Image Acquisition service, which they consider the decisive step.`,
    de: `Als EPSON Scan unter Windows 11 nicht mehr startete, half einem V30-Besitzer die Neuinstallation von Version 3.50 im Windows-7-Kompatibilitätsmodus und ein Neustart des Dienstes „Windows-Bilderfassung“, den er für entscheidend hält.`,
    fr: `EPSON Scan ne s'ouvrant plus sous Windows 11, un propriétaire de V30 l'a récupéré en réinstallant la version 3.50 en mode de compatibilité Windows 7 et en redémarrant le service d'acquisition d'image Windows, étape qu'il juge décisive.`,
    es: `Cuando EPSON Scan dejó de abrirse en Windows 11, un dueño de la V30 lo recuperó reinstalando la versión 3.50 en modo de compatibilidad con Windows 7 y reiniciando el servicio Adquisición de imágenes de Windows, paso que considera decisivo.`,
    it: `Quando EPSON Scan ha smesso di aprirsi su Windows 11, un proprietario della V30 ha risolto reinstallando la versione 3.50 in modalità compatibilità Windows 7 e riavviando il servizio Acquisizione di immagini di Windows, che ritiene il passaggio decisivo.`,
    ja: `Windows 11 で EPSON Scan が起動しなくなった V30 の所有者は、バージョン 3.50 を入れ直して Windows 7 互換モードに設定し、Windows Image Acquisition（WIA）サービスを再起動して復旧しました。決め手は最後の再起動だと見ています。`,
    nl: `Toen EPSON Scan op Windows 11 niet meer opende, kreeg een V30-eigenaar het terug door versie 3.50 opnieuw te installeren in Windows 7-compatibiliteitsmodus en de service Windows Image Acquisition te herstarten; dat laatste ziet hij als doorslaggevend.`,
    pt: `Quando o EPSON Scan parou de abrir no Windows 11, um dono da V30 o recuperou reinstalando a versão 3.50 em modo de compatibilidade com o Windows 7 e reiniciando o serviço Aquisição de Imagens do Windows, passo que considera decisivo.`,
    tr: `Windows 11'de EPSON Scan açılmaz olunca bir V30 kullanıcısı 3.50 sürümünü yeniden kurup Windows 7 uyumluluk moduna aldı ve Windows Görüntü Alma (WIA) hizmetini yeniden başlattı; ona göre asıl çözüm bu son adım.`,
  },
  steps: {
    en: [`Download EPSON Scan 3.50 for the Perfection V30 from Epson's support site and reinstall it.`, 'Install the current Microsoft Visual C++ Redistributable from Microsoft.', 'Right-click the EPSON Scan icon › Properties › Compatibility and choose Windows 7.', 'Press Win + R, run services.msc, right-click "Windows Image Acquisition (WIA)" and choose Restart. Repeat this step if EPSON Scan stops opening again.'],
    de: ['EPSON Scan 3.50 für den Perfection V30 von Epsons Supportseite laden und neu installieren.', 'Das aktuelle Microsoft Visual C++ Redistributable von Microsoft installieren.', 'Rechtsklick auf das EPSON-Scan-Symbol › Eigenschaften › Kompatibilität und Windows 7 wählen.', 'Win + R drücken, services.msc ausführen, Rechtsklick auf „Windows-Bilderfassung (WIA)“ und „Neu starten“ wählen. Bei Bedarf wiederholen.'],
    fr: [`Téléchargez EPSON Scan 3.50 pour la Perfection V30 sur le site d'assistance Epson et réinstallez-le.`, 'Installez la version actuelle de Microsoft Visual C++ Redistributable depuis le site de Microsoft.', `Clic droit sur l'icône EPSON Scan › Propriétés › Compatibilité, puis choisissez Windows 7.`, `Appuyez sur Win + R, lancez services.msc, faites un clic droit sur « Acquisition d'image Windows (WIA) » et choisissez Redémarrer. Recommencez si EPSON Scan ne s'ouvre plus.`],
    es: ['Descarga EPSON Scan 3.50 para la Perfection V30 de la web de soporte de Epson y reinstálalo.', 'Instala la versión actual de Microsoft Visual C++ Redistributable desde Microsoft.', 'Clic derecho en el icono de EPSON Scan › Propiedades › Compatibilidad y elige Windows 7.', 'Pulsa Win + R, ejecuta services.msc, haz clic derecho en «Adquisición de imágenes de Windows (WIA)» y elige Reiniciar. Repítelo si EPSON Scan vuelve a no abrirse.'],
    it: ['Scarica EPSON Scan 3.50 per la Perfection V30 dal sito di supporto Epson e reinstallalo.', 'Installa la versione attuale di Microsoft Visual C++ Redistributable dal sito Microsoft.', `Clic destro sull'icona EPSON Scan › Proprietà › Compatibilità e scegli Windows 7.`, 'Premi Win + R, esegui services.msc, clic destro su "Acquisizione di immagini di Windows (WIA)" e scegli Riavvia. Ripeti se EPSON Scan smette di nuovo di aprirsi.'],
    ja: ['Epson のサポートサイトから Perfection V30 用の EPSON Scan 3.50 をダウンロードして入れ直します。', 'Microsoft の最新の Visual C++ 再頒布可能パッケージをインストールします。', 'EPSON Scan のアイコンを右クリック › プロパティ › 互換性で Windows 7 を選びます。', 'Win + R で services.msc を実行し、「Windows Image Acquisition (WIA)」を右クリックして「再起動」を選びます。また開かなくなったら、この手順を繰り返します。'],
    nl: ['Download EPSON Scan 3.50 voor de Perfection V30 van Epsons supportsite en installeer het opnieuw.', 'Installeer de huidige Microsoft Visual C++ Redistributable van Microsoft.', 'Klik met rechts op het EPSON Scan-pictogram › Eigenschappen › Compatibiliteit en kies Windows 7.', 'Druk op Win + R, voer services.msc uit, klik met rechts op "Windows Image Acquisition (WIA)" en kies Opnieuw starten. Herhaal dit als EPSON Scan weer niet opent.'],
    pt: ['Baixe o EPSON Scan 3.50 para a Perfection V30 no site de suporte da Epson e reinstale-o.', 'Instale a versão atual do Microsoft Visual C++ Redistributable a partir da Microsoft.', 'Clique com o botão direito no ícone do EPSON Scan › Propriedades › Compatibilidade e escolha Windows 7.', 'Pressione Win + R, execute services.msc, clique com o botão direito em "Aquisição de Imagens do Windows (WIA)" e escolha Reiniciar. Repita se o EPSON Scan voltar a não abrir.'],
    tr: [`Perfection V30 için EPSON Scan 3.50'yi Epson'un destek sitesinden indirip yeniden kur.`, `Güncel Microsoft Visual C++ Redistributable paketini Microsoft'tan kur.`, 'EPSON Scan simgesine sağ tıkla › Özellikler › Uyumluluk bölümünden Windows 7 seç.', 'Win + R ile services.msc çalıştır, "Windows Görüntü Alma (WIA)" hizmetine sağ tıklayıp Yeniden Başlat de. EPSON Scan yine açılmazsa bu adımı tekrarla.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/4006209/solution-for-epson-scanner-no-longer-works-after-w?page=6' },
  reported: '2025-04',
};

const BROTHER_CA = 'https://support.brother.com/g/b/oscontents.aspx?c=ca&lang=en&ossid=13';
const BROTHER_NZ = 'https://support.brother.com/g/b/oscontents.aspx?c=nz&lang=en&ossid=13';

// ---------------------------------------------------------------- Webcam

const c170W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `Logitech has no Windows 11 driver for the C170, but one user reports that Windows 11 recognises it by itself and that it only had to be enabled in Settings.`,
    de: `Logitech bietet für die C170 keinen Windows-11-Treiber an, doch laut einem Nutzer erkennt Windows 11 sie von selbst; sie musste nur in den Einstellungen aktiviert werden.`,
    fr: `Logitech ne propose pas de pilote Windows 11 pour la C170, mais un utilisateur signale que Windows 11 la reconnaît tout seul et qu'il a suffi de l'activer dans les Paramètres.`,
    es: `Logitech no ofrece controlador de Windows 11 para la C170, pero un usuario cuenta que Windows 11 la reconoce por sí solo y que bastó con activarla en Configuración.`,
    it: `Logitech non offre un driver per Windows 11 per la C170, ma un utente riferisce che Windows 11 la riconosce da solo e che è bastato attivarla nelle Impostazioni.`,
    ja: `Logitech は C170 の Windows 11 用ドライバーを提供していませんが、Windows 11 が自動で認識し、設定で有効にするだけで使えたというユーザー報告が 1 件あります。`,
    nl: `Logitech heeft geen Windows 11-driver voor de C170, maar volgens een gebruiker herkent Windows 11 hem vanzelf en hoefde hij alleen in Instellingen te worden ingeschakeld.`,
    pt: `A Logitech não tem driver de Windows 11 para a C170, mas um usuário relata que o Windows 11 a reconhece sozinho e que bastou ativá-la nas Configurações.`,
    tr: `Logitech'in C170 için Windows 11 sürücüsü yok; ancak bir kullanıcı Windows 11'in kamerayı kendiliğinden tanıdığını, yalnızca Ayarlar'dan etkinleştirmek gerektiğini yazıyor.`,
  },
  steps: {
    en: ['Plug the webcam in and wait for Windows to recognise it.', 'Open Settings › Bluetooth & devices › Cameras and enable the C170 there.'],
    de: ['Webcam anschließen und warten, bis Windows sie erkennt.', 'Einstellungen › Bluetooth und Geräte › Kameras öffnen und die C170 dort aktivieren.'],
    fr: ['Branchez la webcam et attendez que Windows la reconnaisse.', 'Ouvrez Paramètres › Bluetooth et appareils › Caméras et activez-y la C170.'],
    es: ['Conecta la webcam y espera a que Windows la reconozca.', 'Abre Configuración › Bluetooth y dispositivos › Cámaras y activa allí la C170.'],
    it: ['Collega la webcam e attendi che Windows la riconosca.', 'Apri Impostazioni › Bluetooth e dispositivi › Fotocamere e attiva lì la C170.'],
    ja: ['ウェブカメラを接続し、Windows が認識するのを待ちます。', '設定 › Bluetooth とデバイス › カメラを開き、C170 を有効にします。'],
    nl: [`Sluit de webcam aan en wacht tot Windows hem herkent.`, `Open Instellingen › Bluetooth en apparaten › Camera's en schakel de C170 daar in.`],
    pt: ['Conecte a webcam e espere o Windows reconhecê-la.', 'Abra Configurações › Bluetooth e dispositivos › Câmeras e ative a C170 ali.'],
    tr: [`Kamerayı tak ve Windows'un tanımasını bekle.`, `Ayarlar › Bluetooth ve cihazlar › Kameralar bölümünü açıp C170'i etkinleştir.`],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/4085428/logitech-webcam-c170-hez-keresek-illeszt-programot' },
  reported: '2023-11',
};

// ---------------------------------------------------------------- Audio

const ROLAND_WIN = { label: 'Roland: compatibility with Windows', url: 'https://www.roland.com/global/support/support_news/25090811win1/' };

const studioW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `Roland rates the STUDIO-CAPTURE (UA-1610) as fully compatible with Windows 11 once the driver from its website is installed.`,
    de: `Roland stuft die STUDIO-CAPTURE (UA-1610) als voll kompatibel mit Windows 11 ein, sobald der Treiber von der Roland-Website installiert ist.`,
    fr: `Roland classe la STUDIO-CAPTURE (UA-1610) comme entièrement compatible avec Windows 11, une fois installé le pilote proposé sur son site.`,
    es: `Roland califica la STUDIO-CAPTURE (UA-1610) como totalmente compatible con Windows 11 una vez instalado el controlador de su web.`,
    it: `Roland classifica la STUDIO-CAPTURE (UA-1610) come pienamente compatibile con Windows 11, una volta installato il driver dal suo sito.`,
    ja: `Roland は、サイトで配布しているドライバーを入れれば STUDIO-CAPTURE（UA-1610）は Windows 11 に完全対応するとしています。`,
    nl: `Roland beoordeelt de STUDIO-CAPTURE (UA-1610) als volledig compatibel met Windows 11 zodra de driver van de eigen website is geïnstalleerd.`,
    pt: `A Roland classifica a STUDIO-CAPTURE (UA-1610) como totalmente compatível com o Windows 11 depois de instalado o driver do seu site.`,
    tr: `Roland, kendi sitesindeki sürücü kurulduğunda STUDIO-CAPTURE'ı (UA-1610) Windows 11 ile tam uyumlu gösteriyor.`,
  },
  source: ROLAND_WIN, reported: '2026-10',
};
const studioMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: `Roland's macOS list covers the STUDIO-CAPTURE on macOS 27 Golden Gate, 26 Tahoe and 15 Sequoia; the driver has to be downloaded from Roland.`,
    de: `In Rolands macOS-Liste steht die STUDIO-CAPTURE für macOS 27 Golden Gate, 26 Tahoe und 15 Sequoia als kompatibel; der Treiber muss bei Roland heruntergeladen werden.`,
    fr: `La liste macOS de Roland donne la STUDIO-CAPTURE compatible avec macOS 27 Golden Gate, 26 Tahoe et 15 Sequoia ; le pilote est à télécharger chez Roland.`,
    es: `La lista de macOS de Roland da por compatible la STUDIO-CAPTURE con macOS 27 Golden Gate, 26 Tahoe y 15 Sequoia; el controlador se descarga de Roland.`,
    it: `L'elenco macOS di Roland indica la STUDIO-CAPTURE come compatibile con macOS 27 Golden Gate, 26 Tahoe e 15 Sequoia; il driver va scaricato da Roland.`,
    ja: `Roland の macOS 対応表では、STUDIO-CAPTURE は macOS 27 Golden Gate、26 Tahoe、15 Sequoia に対応しています。ドライバーは Roland のサイトからダウンロードします。`,
    nl: `Volgens Rolands macOS-lijst werkt de STUDIO-CAPTURE op macOS 27 Golden Gate, 26 Tahoe en 15 Sequoia; de driver moet je bij Roland downloaden.`,
    pt: `A lista de macOS da Roland traz a STUDIO-CAPTURE como compatível com o macOS 27 Golden Gate, 26 Tahoe e 15 Sequoia; o driver precisa ser baixado da Roland.`,
    tr: `Roland'ın macOS listesinde STUDIO-CAPTURE, macOS 27 Golden Gate, 26 Tahoe ve 15 Sequoia ile uyumlu görünüyor; sürücünün Roland'dan indirilmesi gerekiyor.`,
  },
  source: { label: 'Roland: compatibility with macOS', url: 'https://www.roland.com/global/support/support_news/25090811m1/' }, reported: '2026-11',
};
const triW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `Unlike the similar DUO-CAPTURE mk2, the TRI-CAPTURE (UA-33) is still marked as fully compatible with Windows 11 on Roland's list, using the driver from its website.`,
    de: `Anders als die ähnliche DUO-CAPTURE mk2 steht die TRI-CAPTURE (UA-33) in Rolands Liste weiterhin als voll kompatibel mit Windows 11, mit dem Treiber von der Website.`,
    fr: `Contrairement à la DUO-CAPTURE mk2, assez proche, la TRI-CAPTURE (UA-33) reste indiquée comme entièrement compatible avec Windows 11 dans la liste de Roland, avec le pilote de son site.`,
    es: `A diferencia de la parecida DUO-CAPTURE mk2, la TRI-CAPTURE (UA-33) sigue figurando como totalmente compatible con Windows 11 en la lista de Roland, con el controlador de su web.`,
    it: `A differenza della simile DUO-CAPTURE mk2, la TRI-CAPTURE (UA-33) risulta ancora pienamente compatibile con Windows 11 nell'elenco di Roland, con il driver del suo sito.`,
    ja: `近い製品の DUO-CAPTURE mk2 とは異なり、TRI-CAPTURE（UA-33）は Roland の対応表で今も Windows 11 に完全対応とされています。ドライバーは Roland のサイトから入手します。`,
    nl: `Anders dan de vergelijkbare DUO-CAPTURE mk2 staat de TRI-CAPTURE (UA-33) op Rolands lijst nog steeds als volledig compatibel met Windows 11, met de driver van de website.`,
    pt: `Ao contrário da parecida DUO-CAPTURE mk2, a TRI-CAPTURE (UA-33) continua marcada como totalmente compatível com o Windows 11 na lista da Roland, com o driver do seu site.`,
    tr: `Benzeri DUO-CAPTURE mk2'nin aksine TRI-CAPTURE (UA-33), Roland'ın listesinde sitedeki sürücüyle hâlâ Windows 11 ile tam uyumlu görünüyor.`,
  },
  source: ROLAND_WIN, reported: '2026-10',
};

const katanaW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `BOSS marks the KATANA-50 MkII as fully compatible with Windows 11; the software for it has to be downloaded from the BOSS website first.`,
    de: `BOSS führt den KATANA-50 MkII als voll kompatibel mit Windows 11; die zugehörige Software muss zuvor von der BOSS-Website geladen werden.`,
    fr: `BOSS indique que le KATANA-50 MkII est entièrement compatible avec Windows 11 ; il faut d'abord télécharger le logiciel correspondant sur le site de BOSS.`,
    es: `BOSS marca el KATANA-50 MkII como totalmente compatible con Windows 11; antes hay que descargar su software de la web de BOSS.`,
    it: `BOSS indica il KATANA-50 MkII come pienamente compatibile con Windows 11; il relativo software va prima scaricato dal sito BOSS.`,
    ja: `BOSS は KATANA-50 MkII を Windows 11 に完全対応としています。必要なソフトウェアは事前に BOSS のサイトからダウンロードします。`,
    nl: `BOSS noemt de KATANA-50 MkII volledig compatibel met Windows 11; de bijbehorende software moet je eerst van de BOSS-website downloaden.`,
    pt: `A BOSS marca o KATANA-50 MkII como totalmente compatível com o Windows 11; antes é preciso baixar o software dele no site da BOSS.`,
    tr: `BOSS, KATANA-50 MkII'yi Windows 11 ile tam uyumlu gösteriyor; gerekli yazılımı önce BOSS'un sitesinden indirmek gerekiyor.`,
  },
  source: { label: 'BOSS: compatibility with Windows', url: 'https://www.boss.info/global/support/support_news/25090811win1/' }, reported: '2026-10',
};
const katanaMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: `The KATANA-50 MkII's driver and editor are listed by BOSS as compatible with macOS 26 Tahoe and 15 Sequoia; macOS 27 Golden Gate was still being tested at the end of October 2026.`,
    de: `Treiber und Editor des KATANA-50 MkII sind laut BOSS mit macOS 26 Tahoe und 15 Sequoia kompatibel; macOS 27 Golden Gate wurde Ende Oktober 2026 noch getestet.`,
    fr: `Le pilote et l'éditeur du KATANA-50 MkII sont donnés compatibles par BOSS avec macOS 26 Tahoe et 15 Sequoia ; macOS 27 Golden Gate était encore en test fin octobre 2026.`,
    es: `Según BOSS, el controlador y el editor del KATANA-50 MkII son compatibles con macOS 26 Tahoe y 15 Sequoia; macOS 27 Golden Gate seguía en pruebas a finales de octubre de 2026.`,
    it: `Secondo BOSS, driver ed editor del KATANA-50 MkII sono compatibili con macOS 26 Tahoe e 15 Sequoia; macOS 27 Golden Gate era ancora in fase di test a fine ottobre 2026.`,
    ja: `BOSS によると、KATANA-50 MkII のドライバーとエディターは macOS 26 Tahoe と 15 Sequoia に対応しています。macOS 27 Golden Gate は 2026 年 10 月末時点で検証中でした。`,
    nl: `Volgens BOSS zijn de driver en editor van de KATANA-50 MkII compatibel met macOS 26 Tahoe en 15 Sequoia; macOS 27 Golden Gate werd eind oktober 2026 nog getest.`,
    pt: `Segundo a BOSS, o driver e o editor do KATANA-50 MkII são compatíveis com o macOS 26 Tahoe e 15 Sequoia; o macOS 27 Golden Gate ainda estava em teste no fim de outubro de 2026.`,
    tr: `BOSS'a göre KATANA-50 MkII'nin sürücüsü ve düzenleyicisi macOS 26 Tahoe ve 15 Sequoia ile uyumlu; macOS 27 Golden Gate, Ekim 2026 sonunda hâlâ test ediliyordu.`,
  },
  source: { label: 'BOSS: compatibility with macOS', url: 'https://www.boss.info/global/support/support_news/25090811m1/' }, reported: '2026-10',
};

const clarettTbW11: Report = {
  system: 'windows-11', status: 'partial',
  summary: {
    en: `Only certain PCs will do: Focusrite asks for an Intel computer with a Thunderbolt 3 port it has tested, calls Thunderbolt 4 and 5 machines unlikely to work, and rules out Windows on ARM.`,
    de: `Nur bestimmte PCs kommen infrage: Focusrite verlangt einen Intel-Rechner mit getestetem Thunderbolt-3-Anschluss, hält den Betrieb an Thunderbolt 4 und 5 für unwahrscheinlich und schließt Windows auf ARM aus.`,
    fr: `Seuls certains PC conviennent : Focusrite demande un ordinateur Intel avec un port Thunderbolt 3 testé par ses soins, juge peu probable le fonctionnement en Thunderbolt 4 et 5 et exclut Windows sur ARM.`,
    es: `Solo sirven ciertos PC: Focusrite pide un equipo Intel con un puerto Thunderbolt 3 que haya probado, considera improbable que funcione con Thunderbolt 4 y 5 y descarta Windows en ARM.`,
    it: `Vanno bene solo alcuni PC: Focusrite richiede un computer Intel con porta Thunderbolt 3 da lei testata, ritiene improbabile il funzionamento con Thunderbolt 4 e 5 ed esclude Windows su ARM.`,
    ja: `使える PC は限られます。Focusrite は動作確認済みの Thunderbolt 3 ポートを備えた Intel 搭載 PC を条件とし、Thunderbolt 4／5 では動作する見込みが低く、ARM 版 Windows は非対応としています。`,
    nl: `Alleen bepaalde pc's zijn geschikt: Focusrite vraagt om een Intel-computer met een door hen geteste Thunderbolt 3-poort, acht werking met Thunderbolt 4 en 5 onwaarschijnlijk en sluit Windows op ARM uit.`,
    pt: `Só alguns PCs servem: a Focusrite pede um computador Intel com porta Thunderbolt 3 testada por ela, considera improvável o funcionamento com Thunderbolt 4 e 5 e descarta o Windows em ARM.`,
    tr: `Yalnızca belirli bilgisayarlarda çalışıyor: Focusrite, test ettiği bir Thunderbolt 3 portuna sahip Intel bilgisayar istiyor, Thunderbolt 4 ve 5'te çalışmasını olası görmüyor ve ARM tabanlı Windows'u desteklemiyor.`,
  },
  steps: {
    en: [`Check Focusrite's list of tested Thunderbolt 3 computers for your model.`, 'Connect the interface through a Thunderbolt 3 to Thunderbolt 2 adapter.', `Install the latest Focusrite Control from Focusrite's website.`],
    de: ['In Focusrites Liste getesteter Thunderbolt-3-Rechner nach deinem Modell suchen.', 'Das Interface über einen Adapter von Thunderbolt 3 auf Thunderbolt 2 anschließen.', 'Die aktuelle Version von Focusrite Control von der Focusrite-Website installieren.'],
    fr: ['Vérifiez que votre ordinateur figure dans la liste Focusrite des PC Thunderbolt 3 testés.', `Branchez l'interface avec un adaptateur Thunderbolt 3 vers Thunderbolt 2.`, 'Installez la dernière version de Focusrite Control depuis le site de Focusrite.'],
    es: ['Comprueba si tu equipo está en la lista de Focusrite de ordenadores Thunderbolt 3 probados.', 'Conecta la interfaz con un adaptador de Thunderbolt 3 a Thunderbolt 2.', 'Instala la última versión de Focusrite Control desde la web de Focusrite.'],
    it: [`Verifica che il tuo computer sia nell'elenco Focusrite dei PC Thunderbolt 3 testati.`, `Collega l'interfaccia con un adattatore da Thunderbolt 3 a Thunderbolt 2.`, `Installa l'ultima versione di Focusrite Control dal sito Focusrite.`],
    ja: ['Focusrite の動作確認済み Thunderbolt 3 PC 一覧に、お使いの機種があるか確認します。', 'Thunderbolt 3 - Thunderbolt 2 アダプターを使って接続します。', 'Focusrite のサイトから最新の Focusrite Control をインストールします。'],
    nl: [`Controleer of je computer op Focusrites lijst van geteste Thunderbolt 3-pc's staat.`, 'Sluit de interface aan via een adapter van Thunderbolt 3 naar Thunderbolt 2.', 'Installeer de nieuwste Focusrite Control van de Focusrite-website.'],
    pt: ['Veja se o seu computador está na lista da Focusrite de PCs Thunderbolt 3 testados.', 'Conecte a interface com um adaptador de Thunderbolt 3 para Thunderbolt 2.', 'Instale a versão mais recente do Focusrite Control pelo site da Focusrite.'],
    tr: [`Bilgisayarının Focusrite'ın test edilmiş Thunderbolt 3 bilgisayarlar listesinde olup olmadığına bak.`, `Ses kartını Thunderbolt 3 - Thunderbolt 2 adaptörüyle bağla.`, `Focusrite Control'ün son sürümünü Focusrite'ın sitesinden kur.`],
  },
  source: { label: 'Focusrite: Clarett Thunderbolt Windows support', url: 'https://support.focusrite.com/hc/en-gb/articles/213119829-Clarett-Thunderbolt-3-4-5-Windows-Support' },
};
const clarettTbMac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: `Audio is supported on macOS 26 Tahoe, but Focusrite says the MIDI ports do not work there and Apple silicon Macs need extra steps before the driver is installed; for macOS 27 it advises staying on Tahoe or older while testing continues.`,
    de: `Audio wird unter macOS 26 Tahoe unterstützt, laut Focusrite funktionieren die MIDI-Anschlüsse dort aber nicht, und Macs mit Apple Silicon brauchen vor der Treiberinstallation zusätzliche Schritte; wegen laufender Tests mit macOS 27 rät der Hersteller, bei Tahoe oder älter zu bleiben.`,
    fr: `L'audio est pris en charge sous macOS 26 Tahoe, mais Focusrite précise que les ports MIDI n'y fonctionnent pas et que les Mac Apple silicon exigent des étapes préalables à l'installation du pilote ; pour macOS 27, il conseille de rester sous Tahoe ou antérieur pendant les tests.`,
    es: `El audio es compatible con macOS 26 Tahoe, pero Focusrite avisa de que los puertos MIDI no funcionan ahí y de que los Mac con Apple silicon requieren pasos previos a instalar el controlador; mientras prueba macOS 27, aconseja seguir en Tahoe o anterior.`,
    it: `L'audio è supportato su macOS 26 Tahoe, ma Focusrite precisa che le porte MIDI non funzionano e che i Mac Apple silicon richiedono passaggi aggiuntivi prima di installare il driver; mentre prosegue i test su macOS 27, consiglia di restare su Tahoe o precedenti.`,
    ja: `macOS 26 Tahoe ではオーディオに対応していますが、Focusrite によると MIDI 端子は動作せず、Apple シリコン Mac ではドライバーの導入前に追加の手順が必要です。macOS 27 は検証中のため、Tahoe 以前を使い続けるよう案内しています。`,
    nl: `Audio wordt ondersteund op macOS 26 Tahoe, maar volgens Focusrite werken de MIDI-poorten daar niet en vragen Apple silicon-Macs extra stappen vóór de driverinstallatie; zolang macOS 27 wordt getest, is het advies om op Tahoe of ouder te blijven.`,
    pt: `O áudio é compatível com o macOS 26 Tahoe, mas a Focusrite avisa que as portas MIDI não funcionam nele e que Macs Apple silicon exigem passos extras antes de instalar o driver; enquanto testa o macOS 27, recomenda ficar no Tahoe ou anterior.`,
    tr: `Ses tarafı macOS 26 Tahoe'de destekleniyor; ancak Focusrite, MIDI portlarının burada çalışmadığını ve Apple silicon Mac'lerde sürücüden önce ek adımlar gerektiğini belirtiyor. macOS 27 testleri sürerken Tahoe veya daha eski sürümde kalmayı öneriyor.`,
  },
  source: { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754-Focusrite-Compatibility-on-macOS' },
  reported: '2026-11',
};

export const run20261217a: Device[] = [
  { slug: 'canon-pixma-mx892', type: 'printers', brand: 'Canon', model: 'PIXMA MX892', kind: INKJET_AIO, reports: [mx892W11] },
  { slug: 'canon-imageclass-mf3010', type: 'printers', brand: 'Canon', model: 'imageCLASS MF3010', kind: LASER_AIO, reports: [mf3010W11] },
  { slug: 'hp-photosmart-c5280', type: 'printers', brand: 'HP', model: 'Photosmart C5280', kind: INKJET_AIO, reports: [c5280W11] },
  { slug: 'epson-perfection-v30', type: 'scanners', brand: 'Epson', model: 'Perfection V30', kind: PHOTO_SCANNER, reports: [v30W11] },
  { slug: 'brother-hl-2130', type: 'printers', brand: 'Brother', model: 'HL-2130', kind: LASER, reports: [brotherW11('HL-2130', BROTHER_NZ)] },
  { slug: 'brother-hl-3170cdw', type: 'printers', brand: 'Brother', model: 'HL-3170CDW', kind: COLOR_LED, reports: [brotherW11('HL-3170CDW', BROTHER_CA)] },
  { slug: 'brother-mfc-7860dw', type: 'printers', brand: 'Brother', model: 'MFC-7860DW', kind: LASER_AIO, reports: [brotherW11('MFC-7860DW', BROTHER_CA)] },
  { slug: 'logitech-c170', type: 'webcams', brand: 'Logitech', model: 'C170', kind: WEBCAM_KIND, reports: [c170W11] },
  { slug: 'roland-studio-capture', type: 'audio', brand: 'Roland', model: 'STUDIO-CAPTURE (UA-1610)', kind: AUDIO_KIND, reports: [studioW11, studioMac] },
  { slug: 'roland-tri-capture', type: 'audio', brand: 'Roland', model: 'TRI-CAPTURE (UA-33)', kind: AUDIO_KIND, reports: [triW11] },
  { slug: 'boss-katana-50-mkii', type: 'audio', brand: 'BOSS', model: 'KATANA-50 MkII', kind: GUITAR_AMP, reports: [katanaW11, katanaMac] },
  { slug: 'focusrite-clarett-thunderbolt', type: 'audio', brand: 'Focusrite', model: 'Clarett (Thunderbolt)', kind: THUNDERBOLT_AUDIO, reports: [clarettTbW11, clarettTbMac] },
];

export const run20261217aExtra: Record<string, Report[]> = {};
