// Run 2026-12-17b: Canon PIXMA Pro9000 Mark II / MP470 / PRO-10 / iX6870, HP OfficeJet 7110 / Officejet Pro K8600, Dell 1100,
// Epson Stylus Pro 3880, PreSonus Studio 24c, M-Audio AIR 192|6, Logitech C920e / StreamCam; LaserJet 1022n on Windows 11.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { presonusMac, presonusW11 } from './devices-2026-12-12a';
import { AUDIO_KIND, WEBCAM_KIND, canonMacCups, mAudioTahoe, mAudioW11 } from './devices-2026-12-13b';
import { INKJET_PRINTER, PHOTO_PRINTER } from './devices-2026-12-13c';
import { LASER } from './devices-2026-12-15a';
import { INKJET_AIO } from './devices-2026-12-16b';

// ---------------------------------------------------------------- Printers, Windows 11

const pro9000W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'Several owners got the Pro9000 Mark II printing on Windows 11 with Canon\'s Windows 10 driver, but the installer often fails to find the printer until its entry is removed and detected again.',
    de: 'Mehrere Besitzer konnten den Pro9000 Mark II unter Windows 11 mit Canons Windows-10-Treiber nutzen; oft findet das Installationsprogramm den Drucker aber erst, wenn sein Eintrag entfernt und neu erkannt wurde.',
    fr: 'Plusieurs utilisateurs impriment avec la Pro9000 Mark II sous Windows 11 grâce au pilote Windows 10 de Canon, mais l\'installateur ne trouve souvent l\'imprimante qu\'après suppression puis nouvelle détection de son entrée.',
    es: 'Varios usuarios lograron imprimir con la Pro9000 Mark II en Windows 11 con el controlador de Canon para Windows 10, pero el instalador a menudo no encuentra la impresora hasta que se elimina su entrada y se vuelve a detectar.',
    it: 'Diversi utenti stampano con la Pro9000 Mark II su Windows 11 usando il driver Canon per Windows 10, ma spesso il programma di installazione trova la stampante solo dopo averne rimosso la voce e ripetuto il rilevamento.',
    ja: '複数のユーザーが Canon の Windows 10 用ドライバーを使い、Windows 11 で Pro9000 Mark II の印刷に成功しています。ただし、登録済みの項目を削除して再検出するまで、インストーラーがプリンターを見つけられないことがよくあります。',
    nl: 'Meerdere gebruikers printen met de Pro9000 Mark II op Windows 11 met Canons Windows 10-driver, maar het installatieprogramma vindt de printer vaak pas nadat de vermelding is verwijderd en opnieuw is gedetecteerd.',
    pt: 'Vários usuários conseguiram imprimir com a Pro9000 Mark II no Windows 11 usando o driver da Canon para Windows 10, mas o instalador muitas vezes só encontra a impressora depois que a entrada dela é removida e detectada de novo.',
    tr: 'Birkaç kullanıcı Pro9000 Mark II\'yi Canon\'un Windows 10 sürücüsüyle Windows 11\'de çalıştırdı; ancak kurulum programı çoğu zaman yazıcıyı, mevcut kaydı silinip yeniden algılatılana kadar bulamıyor.',
  },
  steps: {
    en: ['Download the Windows 10 driver for the Pro9000 Mark II from Canon\'s support site and start the installer.', 'When it waits for the printer, open Device Manager, uninstall the printer\'s entry under Universal Serial Bus controllers and choose "Scan for hardware changes".', 'If the printer shows up as "Unspecified" in Devices and Printers, remove it there, run Canon\'s installer again and restart; more than one attempt may be needed.'],
    de: ['Den Windows-10-Treiber für den Pro9000 Mark II von Canons Support-Website herunterladen und die Installation starten.', 'Wenn sie auf den Drucker wartet, im Geräte-Manager den Druckereintrag unter „USB-Controller“ deinstallieren und „Nach geänderter Hardware suchen“ wählen.', 'Erscheint der Drucker unter „Geräte und Drucker“ als „Nicht angegeben“, dort entfernen, Canons Installation erneut ausführen und neu starten; eventuell sind mehrere Versuche nötig.'],
    fr: ['Téléchargez le pilote Windows 10 de la Pro9000 Mark II sur le site d\'assistance Canon et lancez l\'installation.', 'Quand elle attend l\'imprimante, ouvrez le Gestionnaire de périphériques, désinstallez l\'entrée de l\'imprimante sous « Contrôleurs de bus USB » et choisissez « Rechercher les modifications sur le matériel ».', 'Si l\'imprimante apparaît comme « Non spécifié » dans Périphériques et imprimantes, supprimez-la, relancez l\'installateur Canon et redémarrez ; plusieurs essais peuvent être nécessaires.'],
    es: ['Descarga el controlador de Windows 10 para la Pro9000 Mark II del sitio de soporte de Canon e inicia el instalador.', 'Cuando espere a la impresora, abre el Administrador de dispositivos, desinstala la entrada de la impresora en «Controladoras de bus serie universal» y elige «Buscar cambios de hardware».', 'Si la impresora aparece como «Sin especificar» en Dispositivos e impresoras, quítala, ejecuta de nuevo el instalador de Canon y reinicia; puede hacer falta más de un intento.'],
    it: ['Scarica il driver Windows 10 per la Pro9000 Mark II dal sito di supporto Canon e avvia l\'installazione.', 'Quando attende la stampante, apri Gestione dispositivi, disinstalla la voce della stampante sotto "Controller USB" e scegli "Rileva modifiche hardware".', 'Se la stampante compare come "Non specificato" in Dispositivi e stampanti, rimuovila, riesegui l\'installazione Canon e riavvia; può servire più di un tentativo.'],
    ja: ['Canon のサポートサイトから Pro9000 Mark II の Windows 10 用ドライバーをダウンロードし、インストーラーを起動します。', 'プリンターの接続待ちになったら、デバイスマネージャーの「ユニバーサル シリアル バス コントローラー」にあるプリンターの項目をアンインストールし、「ハードウェア変更のスキャン」を選びます。', '「デバイスとプリンター」で「未指定」と表示される場合は、そこから削除して Canon のインストーラーを再度実行し、再起動します。複数回の試行が必要なこともあります。'],
    nl: ['Download de Windows 10-driver voor de Pro9000 Mark II van Canons supportsite en start de installatie.', 'Wacht het programma op de printer, verwijder dan in Apparaatbeheer de printervermelding onder "USB-controllers" en kies "Zoeken naar gewijzigde apparaten".', 'Staat de printer als "Niet opgegeven" in Apparaten en printers, verwijder hem daar, start Canons installatie opnieuw en herstart; er kan meer dan één poging nodig zijn.'],
    pt: ['Baixe o driver do Windows 10 para a Pro9000 Mark II no site de suporte da Canon e inicie o instalador.', 'Quando ele aguardar a impressora, abra o Gerenciador de Dispositivos, desinstale a entrada da impressora em "Controladores USB" e escolha "Verificar se há alterações de hardware".', 'Se a impressora aparecer como "Não especificado" em Dispositivos e Impressoras, remova-a, execute de novo o instalador da Canon e reinicie; pode ser preciso tentar mais de uma vez.'],
    tr: ['Pro9000 Mark II\'nin Windows 10 sürücüsünü Canon\'un destek sitesinden indirip kurulumu başlat.', 'Kurulum yazıcıyı beklerken Aygıt Yöneticisi\'ni aç, "Evrensel Seri Veri Yolu denetleyicileri" altındaki yazıcı kaydını kaldır ve "Donanım değişikliklerini tara"yı seç.', 'Yazıcı Aygıtlar ve Yazıcılar\'da "Belirtilmemiş" olarak görünüyorsa oradan kaldır, Canon kurulumunu yeniden çalıştır ve bilgisayarı yeniden başlat; birden fazla deneme gerekebilir.'],
  },
  source: { label: 'Canon Community: PIXMA Pro9000 Mark II on Windows 11', url: 'https://community.usa.canon.com/t5/Professional-Photo-Printers/PIXMA-Pro9000-Mark-II-on-Windows-11/m-p/479599' },
};

const mp470W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'There is no Windows 11 driver for the MP470, but one owner got it working on a new Windows 11 desktop by installing the driver from the original Canon CD with an external drive.',
    de: 'Für den MP470 gibt es keinen Windows-11-Treiber, ein Besitzer brachte ihn aber an einem neuen Windows-11-PC zum Laufen, indem er den Treiber per externem Laufwerk von der originalen Canon-CD installierte.',
    fr: 'Il n\'existe pas de pilote Windows 11 pour la MP470, mais un utilisateur l\'a fait fonctionner sur un nouveau PC Windows 11 en installant le pilote depuis le CD Canon d\'origine avec un lecteur externe.',
    es: 'No hay controlador de Windows 11 para la MP470, pero un usuario la hizo funcionar en un PC nuevo con Windows 11 instalando el controlador del CD original de Canon con una unidad externa.',
    it: 'Per la MP470 non esiste un driver Windows 11, ma un utente l\'ha fatta funzionare su un nuovo PC Windows 11 installando il driver dal CD Canon originale con un lettore esterno.',
    ja: 'MP470 用の Windows 11 ドライバーはありませんが、外付けドライブを使って付属の Canon 純正 CD からドライバーを入れ、新しい Windows 11 デスクトップで使えるようになったユーザーがいます。',
    nl: 'Voor de MP470 bestaat geen Windows 11-driver, maar een gebruiker kreeg hem op een nieuwe Windows 11-pc aan de praat door de driver met een extern station vanaf de originele Canon-cd te installeren.',
    pt: 'Não há driver do Windows 11 para a MP470, mas um usuário a fez funcionar em um PC novo com Windows 11 instalando o driver do CD original da Canon com uma unidade externa.',
    tr: 'MP470 için Windows 11 sürücüsü yok, ancak bir kullanıcı harici bir sürücüyle orijinal Canon CD\'sindeki yazıcı sürücüsünü kurarak yeni Windows 11 bilgisayarında çalıştırdı.',
  },
  steps: {
    en: ['Connect a CD/DVD drive to the PC (an external USB one if it has none).', 'Run the setup from the CD that came with the MP470 and install the driver.'],
    de: ['Ein CD-/DVD-Laufwerk an den PC anschließen (extern per USB, falls keines eingebaut ist).', 'Das Setup von der mit dem MP470 gelieferten CD starten und den Treiber installieren.'],
    fr: ['Branchez un lecteur CD/DVD au PC (externe USB s\'il n\'en a pas).', 'Lancez l\'installation depuis le CD fourni avec la MP470 et installez le pilote.'],
    es: ['Conecta una unidad de CD/DVD al PC (externa por USB si no tiene).', 'Ejecuta el instalador del CD que venía con la MP470 e instala el controlador.'],
    it: ['Collega un lettore CD/DVD al PC (esterno USB se non ne ha uno).', 'Avvia l\'installazione dal CD fornito con la MP470 e installa il driver.'],
    ja: ['PC に CD/DVD ドライブを接続します（内蔵していない場合は外付け USB ドライブ）。', 'MP470 に付属の CD からセットアップを実行し、ドライバーをインストールします。'],
    nl: ['Sluit een cd/dvd-station op de pc aan (extern via USB als er geen in zit).', 'Start de installatie vanaf de cd die bij de MP470 zat en installeer de driver.'],
    pt: ['Conecte uma unidade de CD/DVD ao PC (externa USB, se ele não tiver).', 'Execute o instalador do CD que veio com a MP470 e instale o driver.'],
    tr: ['Bilgisayara bir CD/DVD sürücü bağla (dahili yoksa harici USB).', 'MP470 ile gelen CD\'deki kurulumu çalıştırıp yazıcı sürücüsünü kur.'],
  },
  source: { label: 'Microsoft Q&A: Canon PIXMA MP470 with Windows 11', url: 'https://learn.microsoft.com/en-us/answers/questions/4173276/cannot-find-a-driver-for-canon-pixma-mp470-with-wi' },
  reported: '2023-04',
};

const oj7110W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'HP offers no Windows 11 driver for the OfficeJet 7110, but the owner who asked confirmed that it prints with HP\'s generic driver; some model-specific functions may be missing.',
    de: 'HP bietet für den OfficeJet 7110 keinen Windows-11-Treiber an, der Fragesteller bestätigte aber, dass er mit HPs generischem Treiber druckt; einzelne modellspezifische Funktionen können fehlen.',
    fr: 'HP ne propose pas de pilote Windows 11 pour l\'OfficeJet 7110, mais l\'utilisateur à l\'origine de la question confirme qu\'elle imprime avec le pilote générique HP ; certaines fonctions propres au modèle peuvent manquer.',
    es: 'HP no ofrece controlador de Windows 11 para la OfficeJet 7110, pero el usuario que preguntó confirmó que imprime con el controlador genérico de HP; pueden faltar algunas funciones propias del modelo.',
    it: 'HP non offre un driver Windows 11 per l\'OfficeJet 7110, ma l\'utente che ha posto la domanda ha confermato che stampa con il driver generico HP; alcune funzioni specifiche del modello potrebbero mancare.',
    ja: 'HP は OfficeJet 7110 用の Windows 11 ドライバーを提供していませんが、質問したユーザーは HP の汎用ドライバーで印刷できたと報告しています。機種固有の機能は一部使えない場合があります。',
    nl: 'HP biedt geen Windows 11-driver voor de OfficeJet 7110, maar de vraagsteller bevestigde dat hij print met HP\'s generieke driver; sommige modelspecifieke functies kunnen ontbreken.',
    pt: 'A HP não oferece driver do Windows 11 para a OfficeJet 7110, mas o usuário que perguntou confirmou que ela imprime com o driver genérico da HP; algumas funções específicas do modelo podem faltar.',
    tr: 'HP, OfficeJet 7110 için Windows 11 sürücüsü sunmuyor; ancak soruyu soran kullanıcı yazıcının HP\'nin genel sürücüsüyle yazdırdığını doğruladı. Modele özgü bazı işlevler eksik olabilir.',
  },
  steps: {
    en: ['Open Settings › Bluetooth & devices › Printers & scanners and click Add device.', 'If Windows does not find the printer, install the HP Universal Print Driver from HP\'s support site.', 'Accept the generic HP driver when Windows offers it.'],
    de: ['Einstellungen › Bluetooth und Geräte › Drucker und Scanner öffnen und auf „Gerät hinzufügen“ klicken.', 'Findet Windows den Drucker nicht, den HP Universal Print Driver von HPs Support-Website installieren.', 'Den generischen HP-Treiber zulassen, wenn Windows ihn anbietet.'],
    fr: ['Ouvrez Paramètres › Bluetooth et appareils › Imprimantes et scanners et cliquez sur Ajouter un appareil.', 'Si Windows ne trouve pas l\'imprimante, installez le HP Universal Print Driver depuis le site d\'assistance HP.', 'Acceptez le pilote générique HP lorsque Windows le propose.'],
    es: ['Abre Configuración › Bluetooth y dispositivos › Impresoras y escáneres y haz clic en Agregar dispositivo.', 'Si Windows no encuentra la impresora, instala el HP Universal Print Driver desde el sitio de soporte de HP.', 'Acepta el controlador genérico de HP cuando Windows lo ofrezca.'],
    it: ['Apri Impostazioni › Bluetooth e dispositivi › Stampanti e scanner e fai clic su Aggiungi dispositivo.', 'Se Windows non trova la stampante, installa l\'HP Universal Print Driver dal sito di supporto HP.', 'Accetta il driver generico HP quando Windows lo propone.'],
    ja: ['「設定」›「Bluetooth とデバイス」›「プリンターとスキャナー」を開き、「デバイスの追加」をクリックします。', 'Windows がプリンターを見つけられない場合は、HP サポートサイトから HP Universal Print Driver をインストールします。', 'Windows が HP の汎用ドライバーを提示したら、インストールを許可します。'],
    nl: ['Open Instellingen › Bluetooth en apparaten › Printers en scanners en klik op Apparaat toevoegen.', 'Vindt Windows de printer niet, installeer dan de HP Universal Print Driver van HP\'s supportsite.', 'Sta de generieke HP-driver toe als Windows die aanbiedt.'],
    pt: ['Abra Configurações › Bluetooth e dispositivos › Impressoras e scanners e clique em Adicionar dispositivo.', 'Se o Windows não encontrar a impressora, instale o HP Universal Print Driver do site de suporte da HP.', 'Aceite o driver genérico da HP quando o Windows oferecer.'],
    tr: ['Ayarlar › Bluetooth ve cihazlar › Yazıcılar ve tarayıcılar\'ı açıp "Cihaz ekle"ye tıkla.', 'Windows yazıcıyı bulamazsa HP\'nin destek sitesinden HP Universal Print Driver\'ı kur.', 'Windows genel HP sürücüsünü önerdiğinde kabul et.'],
  },
  source: { label: 'HP Community: Looking for drivers for OfficeJet 7110 (Windows 11)', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Looking-for-drivers-for-Officejet-7110-Win-11/m-p/9598535' },
};

const k8600W11: Report = {
  system: 'windows-11', status: 'partial',
  summary: {
    en: 'After a Windows 11 upgrade, an owner got a K8600 driver through Windows Update, but it is very basic and offers no 11x17 or 13x19 inch paper sizes; HP had no better driver to suggest.',
    de: 'Nach dem Upgrade auf Windows 11 fand ein Besitzer über Windows Update einen K8600-Treiber; er ist aber sehr einfach und bietet keine Formate in 11x17 oder 13x19 Zoll. HP konnte keinen besseren Treiber nennen.',
    fr: 'Après le passage à Windows 11, un utilisateur a obtenu un pilote K8600 via Windows Update, mais il est très basique et ne propose pas les formats 11x17 ni 13x19 pouces ; HP n\'avait pas de meilleur pilote à suggérer.',
    es: 'Tras actualizar a Windows 11, un usuario obtuvo un controlador de la K8600 por Windows Update, pero es muy básico y no ofrece los tamaños de 11x17 ni 13x19 pulgadas; HP no pudo sugerir uno mejor.',
    it: 'Dopo il passaggio a Windows 11, un utente ha ottenuto un driver K8600 tramite Windows Update, ma è molto essenziale e non offre i formati 11x17 e 13x19 pollici; HP non ha saputo indicarne uno migliore.',
    ja: 'Windows 11 へのアップグレード後、Windows Update で K8600 のドライバーを入手できたユーザーがいますが、機能はごく基本的で、11x17 インチや 13x19 インチの用紙サイズを選べません。HP からもこれに代わるドライバーの案内はありませんでした。',
    nl: 'Na de upgrade naar Windows 11 kreeg een gebruiker via Windows Update een K8600-driver, maar die is erg beperkt en biedt geen formaten van 11x17 of 13x19 inch; HP had geen betere driver.',
    pt: 'Após migrar para o Windows 11, um usuário obteve um driver da K8600 pelo Windows Update, mas ele é bem básico e não oferece os tamanhos 11x17 e 13x19 polegadas; a HP não tinha um driver melhor para indicar.',
    tr: 'Windows 11\'e geçen bir kullanıcı K8600 sürücüsünü Windows Update üzerinden buldu; ancak sürücü çok temel ve 11x17 ile 13x19 inç kâğıt boyutlarını sunmuyor. HP de daha iyi bir sürücü öneremedi.',
  },
  source: { label: 'HP Community: Officejet Pro K8600 wide format software not working', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/hp-officejet-pro-k8600-wide-format-software-not-working/td-p/9321414' },
  reported: '2025-02',
};

const dell1100W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'Dell\'s own installer refuses to run on Windows 11, but an owner on 23H2 got the Dell 1100 working by unpacking the 64-bit driver from the Microsoft Update Catalog and adding the printer manually.',
    de: 'Dells eigenes Installationsprogramm verweigert unter Windows 11 den Dienst, ein Besitzer mit 23H2 brachte den Dell 1100 aber mit dem entpackten 64-Bit-Treiber aus dem Microsoft Update Catalog und manuellem Hinzufügen zum Laufen.',
    fr: 'L\'installateur de Dell refuse de s\'exécuter sous Windows 11, mais un utilisateur en 23H2 a fait fonctionner la Dell 1100 en extrayant le pilote 64 bits du Catalogue Microsoft Update et en ajoutant l\'imprimante manuellement.',
    es: 'El instalador de Dell se niega a ejecutarse en Windows 11, pero un usuario con 23H2 hizo funcionar la Dell 1100 extrayendo el controlador de 64 bits del Catálogo de Microsoft Update y agregando la impresora manualmente.',
    it: 'Il programma di installazione Dell si rifiuta di partire su Windows 11, ma un utente con 23H2 ha fatto funzionare la Dell 1100 estraendo il driver a 64 bit dal Microsoft Update Catalog e aggiungendo la stampante manualmente.',
    ja: 'Dell 純正のインストーラーは Windows 11 では実行できませんが、23H2 のユーザーが Microsoft Update カタログの 64 ビットドライバーを展開し、プリンターを手動で追加して Dell 1100 を使えるようにしました。',
    nl: 'Dells eigen installatieprogramma weigert op Windows 11, maar een gebruiker met 23H2 kreeg de Dell 1100 werkend door de 64-bits driver uit de Microsoft Update-catalogus uit te pakken en de printer handmatig toe te voegen.',
    pt: 'O instalador da Dell se recusa a rodar no Windows 11, mas um usuário com a versão 23H2 fez a Dell 1100 funcionar extraindo o driver de 64 bits do Catálogo do Microsoft Update e adicionando a impressora manualmente.',
    tr: 'Dell\'in kendi kurulum programı Windows 11\'de çalışmıyor; ancak 23H2 kullanan biri, Microsoft Update Kataloğu\'ndaki 64 bit sürücüyü açıp yazıcıyı elle ekleyerek Dell 1100\'ü çalıştırdı.',
  },
  steps: {
    en: ['Search for the Dell 1100 in the Microsoft Update Catalog and download the 64-bit driver (a CAB file).', 'Extract the contents of the CAB file to a folder.', 'In Printers & scanners, add the printer manually, click "Have Disk" and point it to that folder.'],
    de: ['Im Microsoft Update Catalog nach dem Dell 1100 suchen und den 64-Bit-Treiber (CAB-Datei) herunterladen.', 'Den Inhalt der CAB-Datei in einen Ordner entpacken.', 'Unter „Drucker und Scanner“ den Drucker manuell hinzufügen, auf „Datenträger“ klicken und diesen Ordner angeben.'],
    fr: ['Cherchez la Dell 1100 dans le Catalogue Microsoft Update et téléchargez le pilote 64 bits (fichier CAB).', 'Extrayez le contenu du fichier CAB dans un dossier.', 'Dans Imprimantes et scanners, ajoutez l\'imprimante manuellement, cliquez sur « Disque fourni » et indiquez ce dossier.'],
    es: ['Busca la Dell 1100 en el Catálogo de Microsoft Update y descarga el controlador de 64 bits (archivo CAB).', 'Extrae el contenido del archivo CAB en una carpeta.', 'En Impresoras y escáneres, agrega la impresora manualmente, haz clic en «Usar disco» e indica esa carpeta.'],
    it: ['Cerca la Dell 1100 nel Microsoft Update Catalog e scarica il driver a 64 bit (file CAB).', 'Estrai il contenuto del file CAB in una cartella.', 'In Stampanti e scanner aggiungi la stampante manualmente, fai clic su "Disco driver" e indica quella cartella.'],
    ja: ['Microsoft Update カタログで Dell 1100 を検索し、64 ビットドライバー（CAB ファイル）をダウンロードします。', 'CAB ファイルの中身をフォルダーに展開します。', '「プリンターとスキャナー」でプリンターを手動で追加し、「ディスク使用」をクリックしてそのフォルダーを指定します。'],
    nl: ['Zoek de Dell 1100 in de Microsoft Update-catalogus en download de 64-bits driver (CAB-bestand).', 'Pak de inhoud van het CAB-bestand uit in een map.', 'Voeg de printer bij Printers en scanners handmatig toe, klik op "Diskette" en wijs die map aan.'],
    pt: ['Procure a Dell 1100 no Catálogo do Microsoft Update e baixe o driver de 64 bits (arquivo CAB).', 'Extraia o conteúdo do arquivo CAB para uma pasta.', 'Em Impressoras e scanners, adicione a impressora manualmente, clique em "Com Disco" e indique essa pasta.'],
    tr: ['Microsoft Update Kataloğu\'nda Dell 1100\'ü arayıp 64 bit sürücüyü (CAB dosyası) indir.', 'CAB dosyasının içeriğini bir klasöre çıkar.', 'Yazıcılar ve tarayıcılar\'da yazıcıyı elle ekle, "Disketi Var"a tıkla ve bu klasörü göster.'],
  },
  source: { label: 'ElevenForum: Dell 1100 (mono) laser printer driver for Windows 11', url: 'https://www.elevenforum.com/t/dell-1100-mono-laser-printer-driver-for-windows-11.21942/post-406164' },
  reported: '2024-01',
};

const sp3880W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'A photo software developer reports using his Stylus Pro 3880 with Windows 11 without trouble; another owner\'s printing problem after the upgrade turned out to be solvable and he blamed the new Windows 11 print dialog.',
    de: 'Ein Entwickler von Fotosoftware nutzt seinen Stylus Pro 3880 nach eigenen Angaben problemlos unter Windows 11; ein anderer Besitzer konnte sein Druckproblem nach dem Upgrade lösen und störte sich am neuen Druckdialog von Windows 11.',
    fr: 'Un développeur de logiciel photo indique utiliser sa Stylus Pro 3880 sous Windows 11 sans souci ; un autre utilisateur a résolu son problème d\'impression après la mise à niveau et mettait en cause la nouvelle boîte de dialogue d\'impression.',
    es: 'Un desarrollador de software fotográfico dice usar su Stylus Pro 3880 con Windows 11 sin problemas; otro usuario resolvió su fallo de impresión tras la actualización y culpaba al nuevo cuadro de impresión de Windows 11.',
    it: 'Uno sviluppatore di software fotografico dice di usare la sua Stylus Pro 3880 con Windows 11 senza problemi; un altro utente ha risolto il problema di stampa comparso dopo l\'aggiornamento e dava la colpa alla nuova finestra di stampa.',
    ja: '写真ソフトの開発者が、Stylus Pro 3880 を Windows 11 で問題なく使っていると報告しています。アップグレード後に印刷できなくなった別のユーザーも解決に至っており、Windows 11 の新しい印刷ダイアログを原因に挙げていました。',
    nl: 'Een ontwikkelaar van fotosoftware meldt dat hij zijn Stylus Pro 3880 zonder problemen met Windows 11 gebruikt; een andere eigenaar loste zijn printprobleem na de upgrade op en weet het aan het nieuwe printvenster.',
    pt: 'Um desenvolvedor de software de fotografia diz usar sua Stylus Pro 3880 com o Windows 11 sem problemas; outro usuário resolveu a falha de impressão surgida após a atualização e culpava a nova janela de impressão.',
    tr: 'Bir fotoğraf yazılımı geliştiricisi Stylus Pro 3880\'ini Windows 11\'de sorunsuz kullandığını bildiriyor; yükseltme sonrası yazdıramayan başka bir kullanıcı da sorununu çözdü ve yeni Windows 11 yazdırma penceresini suçladı.',
  },
  source: { label: 'Digital Light & Color forum: Epson 3880 on Windows 11', url: 'https://dl-c.com/forums/viewtopic.php?p=14690' },
  reported: '2025-02',
};

const lj1022nW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Windows 11 recognises the LaserJet 1022n over USB with its own class driver; the owner says documents print fine, although the driver\'s test page never comes out.',
    de: 'Windows 11 erkennt den LaserJet 1022n per USB mit dem eigenen Klassentreiber; laut Besitzer werden Dokumente gedruckt, nur die Testseite des Treibers kommt nie heraus.',
    fr: 'Windows 11 reconnaît la LaserJet 1022n en USB avec son propre pilote de classe ; selon l\'utilisateur, les documents s\'impriment, même si la page de test du pilote ne sort jamais.',
    es: 'Windows 11 reconoce la LaserJet 1022n por USB con su propio controlador de clase; según el usuario, los documentos se imprimen, aunque la página de prueba del controlador nunca sale.',
    it: 'Windows 11 riconosce la LaserJet 1022n via USB con il proprio driver di classe; secondo l\'utente i documenti si stampano, anche se la pagina di prova del driver non esce mai.',
    ja: 'Windows 11 は LaserJet 1022n を USB 接続で認識し、標準のクラスドライバーを使います。ユーザーによると文書は印刷できますが、ドライバーのテストページだけは出てきません。',
    nl: 'Windows 11 herkent de LaserJet 1022n via USB met de eigen klassedriver; volgens de gebruiker worden documenten gewoon afgedrukt, al komt de testpagina van de driver er nooit uit.',
    pt: 'O Windows 11 reconhece a LaserJet 1022n por USB com seu próprio driver de classe; segundo o usuário, os documentos são impressos, embora a página de teste do driver nunca saia.',
    tr: 'Windows 11, LaserJet 1022n\'i USB üzerinden kendi sınıf sürücüsüyle tanıyor; kullanıcıya göre belgeler yazdırılıyor, yalnızca sürücünün sınama sayfası hiç çıkmıyor.',
  },
  source: { label: 'HP Community: How to get HP1022 printer to work in Windows 11', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/How-to-get-HP1022-printer-to-work-in-Windows-11/m-p/9184376' },
  reported: '2024-09',
};

// ---------------------------------------------------------------- Webcams

const C920E_SPECS = { label: 'Logitech: C920e business webcam specifications', url: 'https://hub.sync.logitech.com/c920e/post/specifications---c920e-business-webcam-TKnike7FetCzuAt' };

const c920eW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Logitech\'s C920e specifications list "Windows 10 or later", which covers Windows 11.',
    de: 'Logitechs Spezifikationen zur C920e nennen „Windows 10 oder neuer“ und schließen damit Windows 11 ein.',
    fr: 'Les caractéristiques de la C920e chez Logitech indiquent « Windows 10 ou ultérieur », ce qui inclut Windows 11.',
    es: 'Las especificaciones de Logitech para la C920e indican «Windows 10 o posterior», lo que incluye Windows 11.',
    it: 'Le specifiche di Logitech per la C920e indicano "Windows 10 o successivo", quindi anche Windows 11.',
    ja: 'Logitech の C920e 仕様では対応 OS が「Windows 10 以降」とされており、Windows 11 も含まれます。',
    nl: 'Logitechs specificaties voor de C920e noemen "Windows 10 of nieuwer", dus ook Windows 11.',
    pt: 'As especificações da Logitech para a C920e indicam "Windows 10 ou posterior", o que inclui o Windows 11.',
    tr: 'Logitech\'in C920e teknik özellikleri "Windows 10 veya üstü" diyor; bu Windows 11\'i de kapsıyor.',
  },
  source: C920E_SPECS,
  reported: '2024-10',
};

const c920eMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Logitech lists macOS 10.10 or later for the C920e, with HD 720p video calls in FaceTime and 1080p recording in QuickTime Player.',
    de: 'Logitech nennt für die C920e macOS 10.10 oder neuer, mit HD-Videoanrufen (720p) in FaceTime und 1080p-Aufnahmen im QuickTime Player.',
    fr: 'Logitech indique macOS 10.10 ou ultérieur pour la C920e, avec appels vidéo HD 720p dans FaceTime et enregistrement 1080p dans QuickTime Player.',
    es: 'Logitech indica macOS 10.10 o posterior para la C920e, con videollamadas HD de 720p en FaceTime y grabación a 1080p en QuickTime Player.',
    it: 'Logitech indica macOS 10.10 o successivo per la C920e, con videochiamate HD a 720p in FaceTime e registrazione a 1080p in QuickTime Player.',
    ja: 'Logitech は C920e の対応環境を macOS 10.10 以降としており、FaceTime では 720p の HD ビデオ通話、QuickTime Player では 1080p の録画ができます。',
    nl: 'Logitech noemt macOS 10.10 of nieuwer voor de C920e, met HD-videobellen (720p) in FaceTime en 1080p-opnamen in QuickTime Player.',
    pt: 'A Logitech indica macOS 10.10 ou posterior para a C920e, com chamadas de vídeo HD 720p no FaceTime e gravação em 1080p no QuickTime Player.',
    tr: 'Logitech, C920e için macOS 10.10 veya üstünü belirtiyor; FaceTime\'da 720p HD görüntülü görüşme, QuickTime Player\'da 1080p kayıt yapılabiliyor.',
  },
  source: C920E_SPECS,
  reported: '2024-10',
};

const streamcamW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Logitech\'s StreamCam requirements for use with Logitech Capture list "Windows 10 or later", which covers Windows 11; on a USB 2.0 port video is limited to 720p at 30 fps.',
    de: 'Logitechs Anforderungen für die StreamCam mit Logitech Capture nennen „Windows 10 oder neuer“, also auch Windows 11; an einem USB-2.0-Anschluss ist das Bild auf 720p mit 30 fps begrenzt.',
    fr: 'La configuration requise par Logitech pour la StreamCam avec Logitech Capture indique « Windows 10 ou ultérieur », donc aussi Windows 11 ; sur un port USB 2.0, la vidéo est limitée à 720p à 30 ips.',
    es: 'Los requisitos de Logitech para usar la StreamCam con Logitech Capture indican «Windows 10 o posterior», lo que incluye Windows 11; en un puerto USB 2.0 el vídeo se limita a 720p a 30 fps.',
    it: 'I requisiti di Logitech per la StreamCam con Logitech Capture indicano "Windows 10 o successivo", quindi anche Windows 11; su una porta USB 2.0 il video è limitato a 720p a 30 fps.',
    ja: 'Logitech Capture と併用する場合の StreamCam の動作環境は「Windows 10 以降」で、Windows 11 も含まれます。USB 2.0 ポートでは映像が 720p・30fps に制限されます。',
    nl: 'Logitechs eisen voor de StreamCam met Logitech Capture noemen "Windows 10 of nieuwer", dus ook Windows 11; op een USB 2.0-poort is het beeld beperkt tot 720p met 30 fps.',
    pt: 'Os requisitos da Logitech para usar a StreamCam com o Logitech Capture indicam "Windows 10 ou posterior", o que inclui o Windows 11; em uma porta USB 2.0 o vídeo fica limitado a 720p a 30 fps.',
    tr: 'Logitech\'in StreamCam\'i Logitech Capture ile kullanma gereksinimleri "Windows 10 veya üstü" diyor; bu Windows 11\'i de kapsıyor. USB 2.0 bağlantı noktasında görüntü 720p/30 fps ile sınırlı.',
  },
  source: { label: 'Logitech: StreamCam system requirements with Logitech Capture', url: 'https://support.logi.com/hc/en-us/articles/360042073534-What-are-the-system-requirements-for-Logitech-StreamCam-when-used-with-Logitech-Capture' },
};

// ---------------------------------------------------------------- Run

export const run20261217b: Device[] = [
  { slug: 'canon-pixma-pro9000-mark-ii', type: 'printers', brand: 'Canon', model: 'PIXMA Pro9000 Mark II', kind: PHOTO_PRINTER, reports: [pro9000W11] },
  { slug: 'canon-pixma-mp470', type: 'printers', brand: 'Canon', model: 'PIXMA MP470', kind: INKJET_AIO, reports: [mp470W11] },
  { slug: 'canon-pixma-pro-10', type: 'printers', brand: 'Canon', model: 'PIXMA PRO-10', kind: PHOTO_PRINTER, reports: [canonMacCups('PIXMA PRO-10')] },
  { slug: 'canon-pixma-ix6870', type: 'printers', brand: 'Canon', model: 'PIXMA iX6870', kind: INKJET_PRINTER, reports: [canonMacCups('PIXMA iX6870')] },
  { slug: 'hp-officejet-7110', type: 'printers', brand: 'HP', model: 'OfficeJet 7110', kind: INKJET_PRINTER, reports: [oj7110W11] },
  { slug: 'hp-officejet-pro-k8600', type: 'printers', brand: 'HP', model: 'Officejet Pro K8600', kind: INKJET_PRINTER, reports: [k8600W11] },
  { slug: 'dell-1100', type: 'printers', brand: 'Dell', model: '1100', kind: LASER, reports: [dell1100W11] },
  { slug: 'epson-stylus-pro-3880', type: 'printers', brand: 'Epson', model: 'Stylus Pro 3880', kind: INKJET_PRINTER, reports: [sp3880W11] },
  { slug: 'presonus-studio-24c', type: 'audio', brand: 'PreSonus', model: 'Studio 24c', kind: AUDIO_KIND, reports: [presonusW11('Studio 24c'), presonusMac('Studio 24c')] },
  { slug: 'm-audio-air-192-6', type: 'audio', brand: 'M-Audio', model: 'AIR 192|6', kind: AUDIO_KIND, reports: [mAudioW11('AIR 192|6'), mAudioTahoe('AIR 192|6')] },
  { slug: 'logitech-c920e', type: 'webcams', brand: 'Logitech', model: 'C920e', kind: WEBCAM_KIND, reports: [c920eW11, c920eMac] },
  { slug: 'logitech-streamcam', type: 'webcams', brand: 'Logitech', model: 'StreamCam', kind: WEBCAM_KIND, reports: [streamcamW11] },
];

export const run20261217bExtra: Record<string, Report[]> = {
  'hp-laserjet-1022n': [lj1022nW11],
};
