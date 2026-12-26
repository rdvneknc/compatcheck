// Run 2026-12-15a: Windows 11 reports for older printers (HP Deskjet F4180, Samsung Xpress M2070F, Brother HL-3140CW,
// Canon imageCLASS LBP6030w, Epson LX-310 / L5190), CanoScan 8800F on Windows 11, Canon PIXMA MP287 on macOS,
// Microsoft LifeCam Studio / VX-3000, TASCAM US-2x2, Focusrite iTrack Solo and Saffire 6 USB.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND, canonMacCups, canonPixma, epsonInkTank } from './devices-2026-12-13b';
import { scarlett3Mac } from './devices-2026-12-13a';
import { focusriteW11 } from './devices-2026-12-14b';

const INKJET_AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const LASER_AIO: Localized<string> = { en: 'Laser all-in-one', de: 'Laser-Multifunktionsgerät', fr: 'Multifonction laser', es: 'Multifunción láser', it: 'Multifunzione laser', ja: 'レーザー複合機', nl: 'Laser-all-in-one', pt: 'Multifuncional a laser', tr: 'Lazer çok fonksiyonlu' };
export const LASER: Localized<string> = { en: 'Mono laser printer', de: 'Schwarzweiß-Laserdrucker', fr: 'Imprimante laser monochrome', es: 'Impresora láser monocromo', it: 'Stampante laser monocromatica', ja: 'モノクロレーザープリンター', nl: 'Zwart-wit laserprinter', pt: 'Impressora laser monocromática', tr: 'Siyah beyaz lazer yazıcı' };
export const COLOR_LED: Localized<string> = { en: 'Color LED printer', de: 'Farb-LED-Drucker', fr: 'Imprimante LED couleur', es: 'Impresora LED a color', it: 'Stampante LED a colori', ja: 'カラー LED プリンター', nl: 'Kleuren-ledprinter', pt: 'Impressora LED colorida', tr: 'Renkli LED yazıcı' };
export const DOT_MATRIX: Localized<string> = { en: 'Dot-matrix printer', de: 'Nadeldrucker', fr: 'Imprimante matricielle', es: 'Impresora matricial', it: 'Stampante ad aghi', ja: 'ドットインパクトプリンター', nl: 'Matrixprinter', pt: 'Impressora matricial', tr: 'Nokta vuruşlu yazıcı' };

// ---------------------------------------------------------------- Printers and scanners, Windows 11

const f4180W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'HP offers no Windows 11 setup for it, but one owner got the Deskjet F4180 printing on Windows 11 Pro with the HP driver offered under optional updates in Windows Update; the post does not cover scanning.',
    de: 'HP bietet dafür keine Einrichtung unter Windows 11, aber ein Besitzer brachte den Deskjet F4180 unter Windows 11 Pro mit dem HP-Treiber aus den optionalen Updates von Windows Update zum Drucken; zum Scannen sagt der Beitrag nichts.',
    fr: "HP ne propose pas d'installation pour Windows 11, mais un propriétaire a réussi à imprimer avec la Deskjet F4180 sous Windows 11 Pro grâce au pilote HP proposé dans les mises à jour facultatives de Windows Update ; le message ne parle pas de la numérisation.",
    es: 'HP no ofrece instalación para Windows 11, pero un propietario consiguió imprimir con la Deskjet F4180 en Windows 11 Pro con el controlador de HP que aparece en las actualizaciones opcionales de Windows Update; el mensaje no habla del escaneo.',
    it: "HP non offre un'installazione per Windows 11, ma un proprietario è riuscito a stampare con la Deskjet F4180 su Windows 11 Pro usando il driver HP proposto tra gli aggiornamenti facoltativi di Windows Update; il post non parla della scansione.",
    ja: 'HP は Windows 11 向けのセットアップを提供していませんが、あるユーザーは Windows Update のオプションの更新プログラムに表示される HP ドライバーで、Windows 11 Pro から Deskjet F4180 で印刷できるようになりました。スキャンについての記載はありません。',
    nl: 'HP biedt geen installatie voor Windows 11, maar een eigenaar kreeg de Deskjet F4180 aan het printen op Windows 11 Pro met de HP-driver uit de optionele updates van Windows Update; over scannen zegt het bericht niets.',
    pt: 'A HP não oferece instalação para o Windows 11, mas um proprietário conseguiu imprimir com a Deskjet F4180 no Windows 11 Pro com o driver da HP que aparece nas atualizações opcionais do Windows Update; a publicação não fala da digitalização.',
    tr: "HP, Windows 11 için kurulum sunmuyor; ancak bir kullanıcı Deskjet F4180'i Windows Update'in isteğe bağlı güncelleştirmelerinde çıkan HP sürücüsüyle Windows 11 Pro'da yazdırır hale getirdi. Gönderide taramadan söz edilmiyor.",
  },
  steps: {
    en: ['Turn the printer on and connect it by USB.', 'Open Settings › Windows Update, install everything offered and restart until nothing is left.', 'Go to Advanced options › Optional updates, tick the HP printer driver entries and install them.', 'Restart with the printer connected; it appears as "HP Deskjet F4100 Series" under Printers & scanners.'],
    de: ['Drucker einschalten und per USB anschließen.', 'Einstellungen › Windows Update öffnen, alles Angebotene installieren und neu starten, bis nichts mehr übrig ist.', 'Unter Erweiterte Optionen › Optionale Updates die HP-Druckertreiber anhaken und installieren.', 'Mit angeschlossenem Drucker neu starten; er erscheint unter „Drucker und Scanner“ als „HP Deskjet F4100 Series“.'],
    fr: ["Allumez l'imprimante et branchez-la en USB.", "Ouvrez Paramètres › Windows Update, installez tout ce qui est proposé et redémarrez jusqu'à ce qu'il ne reste rien.", "Dans Options avancées › Mises à jour facultatives, cochez les pilotes d'imprimante HP et installez-les.", "Redémarrez avec l'imprimante branchée ; elle apparaît sous le nom « HP Deskjet F4100 Series » dans Imprimantes et scanners."],
    es: ['Enciende la impresora y conéctala por USB.', 'Abre Configuración › Windows Update, instala todo lo que aparezca y reinicia hasta que no quede nada.', 'En Opciones avanzadas › Actualizaciones opcionales, marca los controladores de impresora HP e instálalos.', 'Reinicia con la impresora conectada; aparece como «HP Deskjet F4100 Series» en Impresoras y escáneres.'],
    it: ['Accendi la stampante e collegala via USB.', 'Apri Impostazioni › Windows Update, installa tutto ciò che viene proposto e riavvia finché non resta nulla.', 'In Opzioni avanzate › Aggiornamenti facoltativi seleziona i driver stampante HP e installali.', 'Riavvia con la stampante collegata: compare come "HP Deskjet F4100 Series" in Stampanti e scanner.'],
    ja: ['プリンターの電源を入れ、USB で接続します。', '「設定」›「Windows Update」を開き、表示される更新をすべてインストールし、残りがなくなるまで再起動します。', '「詳細オプション」›「オプションの更新プログラム」で HP のプリンタードライバーにチェックを入れてインストールします。', 'プリンターを接続したまま再起動すると、「プリンターとスキャナー」に「HP Deskjet F4100 Series」と表示されます。'],
    nl: ['Zet de printer aan en sluit hem aan via USB.', 'Open Instellingen › Windows Update, installeer alles wat wordt aangeboden en start opnieuw op tot er niets meer over is.', 'Vink bij Geavanceerde opties › Optionele updates de HP-printerdrivers aan en installeer ze.', 'Start opnieuw op met de printer aangesloten; hij verschijnt als "HP Deskjet F4100 Series" bij Printers en scanners.'],
    pt: ['Ligue a impressora e conecte-a por USB.', 'Abra Configurações › Windows Update, instale tudo o que for oferecido e reinicie até não restar nada.', 'Em Opções avançadas › Atualizações opcionais, marque os drivers de impressora HP e instale-os.', 'Reinicie com a impressora conectada; ela aparece como "HP Deskjet F4100 Series" em Impressoras e scanners.'],
    tr: ['Yazıcıyı aç ve USB ile bağla.', 'Ayarlar › Windows Update\'i aç, sunulan her şeyi kur ve geriye güncelleme kalmayana kadar yeniden başlat.', 'Gelişmiş seçenekler › İsteğe bağlı güncelleştirmeler altında HP yazıcı sürücülerini işaretleyip kur.', 'Yazıcı bağlıyken yeniden başlat; Yazıcılar ve tarayıcılar altında "HP Deskjet F4100 Series" adıyla görünür.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/7490975' },
  reported: '2024-03',
};

const m2070fW11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: "After an update to Windows 11 24H2, one owner's M2070F was detected only as a scanner; running the printer diagnostic utility from HP's support page for the Xpress SL-M2070 series brought printing back.",
    de: 'Nach dem Update auf Windows 11 24H2 wurde der M2070F eines Besitzers nur noch als Scanner erkannt; das Drucker-Diagnoseprogramm von HPs Supportseite für die Xpress-SL-M2070-Serie brachte das Drucken zurück.',
    fr: "Après la mise à jour vers Windows 11 24H2, la M2070F d'un utilisateur n'était plus détectée que comme scanner ; l'utilitaire de diagnostic d'imprimante de la page d'assistance HP de la série Xpress SL-M2070 a rétabli l'impression.",
    es: 'Tras actualizar a Windows 11 24H2, la M2070F de un usuario solo se detectaba como escáner; la utilidad de diagnóstico de impresoras de la página de soporte de HP para la serie Xpress SL-M2070 recuperó la impresión.',
    it: "Dopo l'aggiornamento a Windows 11 24H2, la M2070F di un utente veniva rilevata solo come scanner; l'utilità di diagnostica della stampante nella pagina di supporto HP della serie Xpress SL-M2070 ha ripristinato la stampa.",
    ja: 'Windows 11 24H2 への更新後、あるユーザーの M2070F はスキャナーとしてしか認識されなくなりましたが、HP の Xpress SL-M2070 シリーズのサポートページにあるプリンター診断ツールを実行すると、再び印刷できるようになりました。',
    nl: 'Na de update naar Windows 11 24H2 werd de M2070F van een gebruiker alleen nog als scanner herkend; het printerdiagnoseprogramma van HPs supportpagina voor de Xpress SL-M2070-serie kreeg het printen weer aan de praat.',
    pt: 'Depois da atualização para o Windows 11 24H2, a M2070F de um usuário só era detectada como scanner; o utilitário de diagnóstico de impressora da página de suporte da HP para a série Xpress SL-M2070 fez a impressão voltar.',
    tr: "Windows 11 24H2 güncellemesinden sonra bir kullanıcının M2070F'i yalnızca tarayıcı olarak algılandı; HP'nin Xpress SL-M2070 serisi destek sayfasındaki yazıcı tanılama aracını çalıştırınca yazdırma geri geldi.",
  },
  steps: {
    en: ["Open the Samsung Xpress SL-M2070 series page on HP's support site (HP now hosts Samsung printer support).", 'Download and run the printer diagnostic utility offered there, with the printer switched on and connected.', 'Print a test page.'],
    de: ['Öffne die Seite der Samsung-Xpress-SL-M2070-Serie auf HPs Support-Website (HP betreut inzwischen Samsung-Drucker).', 'Lade das dort angebotene Drucker-Diagnoseprogramm herunter und starte es bei eingeschaltetem, verbundenem Drucker.', 'Drucke eine Testseite.'],
    fr: ["Ouvrez la page de la série Samsung Xpress SL-M2070 sur le site d'assistance HP (HP gère désormais les imprimantes Samsung).", "Téléchargez et lancez l'utilitaire de diagnostic proposé, imprimante allumée et connectée.", 'Imprimez une page de test.'],
    es: ['Abre la página de la serie Samsung Xpress SL-M2070 en el sitio de soporte de HP (HP se encarga ahora de las impresoras Samsung).', 'Descarga y ejecuta la utilidad de diagnóstico que se ofrece allí, con la impresora encendida y conectada.', 'Imprime una página de prueba.'],
    it: ['Apri la pagina della serie Samsung Xpress SL-M2070 sul sito di supporto HP (ora è HP a gestire le stampanti Samsung).', "Scarica ed esegui l'utilità di diagnostica proposta, con la stampante accesa e collegata.", 'Stampa una pagina di prova.'],
    ja: ['HP のサポートサイトで Samsung Xpress SL-M2070 シリーズのページを開きます（Samsung プリンターのサポートは現在 HP が担当しています）。', 'プリンターの電源を入れて接続した状態で、そこにあるプリンター診断ツールをダウンロードして実行します。', 'テストページを印刷します。'],
    nl: ['Open de pagina van de Samsung Xpress SL-M2070-serie op de supportsite van HP (HP beheert nu de Samsung-printers).', 'Download en start het printerdiagnoseprogramma dat daar staat, met de printer aan en aangesloten.', 'Druk een testpagina af.'],
    pt: ['Abra a página da série Samsung Xpress SL-M2070 no site de suporte da HP (a HP agora cuida das impressoras Samsung).', 'Baixe e execute o utilitário de diagnóstico oferecido ali, com a impressora ligada e conectada.', 'Imprima uma página de teste.'],
    tr: ["HP'nin destek sitesinde Samsung Xpress SL-M2070 serisi sayfasını aç (Samsung yazıcıların desteğini artık HP veriyor).", 'Yazıcı açık ve bağlıyken oradaki yazıcı tanılama aracını indirip çalıştır.', 'Bir test sayfası yazdır.'],
  },
  source: { label: 'ElevenForum', url: 'https://www.elevenforum.com/t/samsung-xpress-m2070f-printer.30594/latest' },
  reported: '2024-11',
};

const hl3140W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: "It prints on Windows 11 with Brother's driver, but jobs can be very slow over Wi-Fi: removing and reinstalling the driver restored normal speed for one owner, while another still had slow printing in 2026.",
    de: 'Er druckt unter Windows 11 mit Brothers Treiber, über WLAN aber teils sehr langsam: Bei einem Besitzer half es, den Treiber zu entfernen und neu zu installieren, bei einem anderen blieb das Drucken 2026 weiterhin langsam.',
    fr: "Elle imprime sous Windows 11 avec le pilote Brother, mais parfois très lentement en Wi-Fi : désinstaller puis réinstaller le pilote a rétabli la vitesse normale chez un propriétaire, alors qu'un autre avait toujours des impressions lentes en 2026.",
    es: 'Imprime en Windows 11 con el controlador de Brother, pero por Wi-Fi puede ir muy lenta: a un propietario le bastó desinstalar y reinstalar el controlador para recuperar la velocidad, mientras que otro seguía con impresión lenta en 2026.',
    it: 'Stampa su Windows 11 con il driver Brother, ma via Wi-Fi può essere molto lenta: a un proprietario è bastato rimuovere e reinstallare il driver per tornare alla velocità normale, mentre un altro nel 2026 aveva ancora stampe lente.',
    ja: 'Windows 11 でも Brother のドライバーで印刷できますが、Wi-Fi 経由では非常に遅くなることがあります。あるユーザーはドライバーを削除して再インストールすると通常の速度に戻りましたが、2026 年時点でも遅いままという報告もあります。',
    nl: 'Hij print op Windows 11 met de driver van Brother, maar via wifi soms erg traag: bij één eigenaar hielp het om de driver te verwijderen en opnieuw te installeren, terwijl het printen bij een ander in 2026 nog steeds traag was.',
    pt: 'Imprime no Windows 11 com o driver da Brother, mas pode ficar muito lenta por Wi-Fi: para um proprietário, remover e reinstalar o driver devolveu a velocidade normal, enquanto outro ainda tinha impressão lenta em 2026.',
    tr: "Brother'ın sürücüsüyle Windows 11'de yazdırıyor, ancak Wi-Fi üzerinden çok yavaş olabiliyor: Bir kullanıcıda sürücüyü kaldırıp yeniden kurmak normal hızı geri getirdi, bir başkasında ise yavaşlık 2026'da hâlâ sürüyordu.",
  },
  steps: {
    en: ['Remove the HL-3140CW under Settings › Bluetooth & devices › Printers & scanners and uninstall its Brother driver.', "Download the HL-3140CW driver again from Brother's support site and install it.", 'Print a one-page document to check the speed.'],
    de: ['Entferne den HL-3140CW unter Einstellungen › Bluetooth und Geräte › Drucker und Scanner und deinstalliere den Brother-Treiber.', 'Lade den HL-3140CW-Treiber erneut von Brothers Support-Website herunter und installiere ihn.', 'Drucke ein einseitiges Dokument, um die Geschwindigkeit zu prüfen.'],
    fr: ['Supprimez la HL-3140CW dans Paramètres › Bluetooth et appareils › Imprimantes et scanners, puis désinstallez son pilote Brother.', "Téléchargez à nouveau le pilote HL-3140CW sur le site d'assistance Brother et installez-le.", "Imprimez un document d'une page pour vérifier la vitesse."],
    es: ['Quita la HL-3140CW en Configuración › Bluetooth y dispositivos › Impresoras y escáneres y desinstala su controlador de Brother.', 'Descarga de nuevo el controlador de la HL-3140CW desde el sitio de soporte de Brother e instálalo.', 'Imprime un documento de una página para comprobar la velocidad.'],
    it: ['Rimuovi la HL-3140CW in Impostazioni › Bluetooth e dispositivi › Stampanti e scanner e disinstalla il driver Brother.', 'Scarica di nuovo il driver della HL-3140CW dal sito di supporto Brother e installalo.', 'Stampa un documento di una pagina per verificare la velocità.'],
    ja: ['「設定」›「Bluetooth とデバイス」›「プリンターとスキャナー」で HL-3140CW を削除し、Brother のドライバーをアンインストールします。', 'Brother のサポートサイトから HL-3140CW のドライバーをもう一度ダウンロードしてインストールします。', '1 ページの文書を印刷して速度を確認します。'],
    nl: ['Verwijder de HL-3140CW bij Instellingen › Bluetooth en apparaten › Printers en scanners en verwijder de Brother-driver.', 'Download de HL-3140CW-driver opnieuw van Brothers supportsite en installeer hem.', 'Print een document van één pagina om de snelheid te controleren.'],
    pt: ['Remova a HL-3140CW em Configurações › Bluetooth e dispositivos › Impressoras e scanners e desinstale o driver da Brother.', 'Baixe novamente o driver da HL-3140CW no site de suporte da Brother e instale-o.', 'Imprima um documento de uma página para conferir a velocidade.'],
    tr: ["Ayarlar › Bluetooth ve cihazlar › Yazıcılar ve tarayıcılar altında HL-3140CW'yi kaldır ve Brother sürücüsünü sil.", "HL-3140CW sürücüsünü Brother'ın destek sitesinden yeniden indirip kur.", 'Hızı kontrol etmek için tek sayfalık bir belge yazdır.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/12132198' },
  reported: '2025-07',
};

const lbp6030wW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "Canon's support team confirms the LBP6030w is compatible with 64-bit Windows 11 Pro and points to the UFRII LT printer driver version 21.11 on Canon USA's site.",
    de: 'Canons Support bestätigt, dass der LBP6030w mit Windows 11 Pro (64 Bit) kompatibel ist, und verweist auf den UFRII-LT-Druckertreiber Version 21.11 auf der Website von Canon USA.',
    fr: "L'assistance Canon confirme que la LBP6030w est compatible avec Windows 11 Pro 64 bits et renvoie au pilote d'imprimante UFRII LT version 21.11 sur le site de Canon USA.",
    es: 'El soporte de Canon confirma que la LBP6030w es compatible con Windows 11 Pro de 64 bits y remite al controlador de impresora UFRII LT versión 21.11 en el sitio de Canon USA.',
    it: "L'assistenza Canon conferma che la LBP6030w è compatibile con Windows 11 Pro a 64 bit e rimanda al driver di stampa UFRII LT versione 21.11 sul sito di Canon USA.",
    ja: 'Canon のサポート担当者は、LBP6030w が 64 ビット版 Windows 11 Pro に対応していると回答し、Canon USA のサイトにある UFRII LT プリンタードライバー バージョン 21.11 を案内しています。',
    nl: 'Canons support bevestigt dat de LBP6030w compatibel is met 64-bits Windows 11 Pro en verwijst naar UFRII LT-printerdriver versie 21.11 op de site van Canon USA.',
    pt: 'O suporte da Canon confirma que a LBP6030w é compatível com o Windows 11 Pro de 64 bits e indica o driver de impressora UFRII LT versão 21.11 no site da Canon USA.',
    tr: "Canon destek ekibi LBP6030w'nin 64 bit Windows 11 Pro ile uyumlu olduğunu doğruluyor ve Canon USA sitesindeki UFRII LT yazıcı sürücüsünün 21.11 sürümünü gösteriyor.",
  },
  source: { label: 'Canon Community (USA)', url: 'https://community.usa.canon.com/t5/Office-Printers/is-imageCLASS-LBP6030w-compatible-with-windows-11-pro/m-p/440865' },
  reported: '2023-10',
};

const lx310W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "Epson's Windows 11 support list includes the LX-310 in its dot-matrix section, so use the driver from the LX-310 page on Epson's support site.",
    de: 'Epsons Windows-11-Supportliste enthält den LX-310 im Abschnitt für Nadeldrucker; nimm den Treiber von der LX-310-Seite auf Epsons Support-Website.',
    fr: "La liste de prise en charge Windows 11 d'Epson inclut la LX-310 parmi les imprimantes matricielles : utilisez le pilote de la page LX-310 du site d'assistance Epson.",
    es: 'La lista de compatibilidad con Windows 11 de Epson incluye la LX-310 entre las impresoras matriciales, así que usa el controlador de la página de la LX-310 en el sitio de soporte de Epson.',
    it: "L'elenco di supporto Windows 11 di Epson include la LX-310 tra le stampanti ad aghi: usa il driver della pagina LX-310 sul sito di supporto Epson.",
    ja: 'Epson の Windows 11 対応リストでは、LX-310 がドットインパクトプリンターの欄に掲載されています。Epson サポートサイトの LX-310 のページにあるドライバーを使ってください。',
    nl: 'Epsons Windows 11-ondersteuningslijst noemt de LX-310 bij de matrixprinters; gebruik de driver van de LX-310-pagina op Epsons supportsite.',
    pt: 'A lista de suporte ao Windows 11 da Epson inclui a LX-310 entre as impressoras matriciais, então use o driver da página da LX-310 no site de suporte da Epson.',
    tr: "Epson'un Windows 11 destek listesi LX-310'u nokta vuruşlu yazıcılar bölümünde gösteriyor; Epson destek sitesindeki LX-310 sayfasındaki sürücüyü kullan.",
  },
  source: { label: 'Epson (official Windows 11 support list)', url: 'https://download.epson.com.sg/generic_brochures/Windows_11.pdf' },
};

const canoscan8800fW11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: "Owners run the CanoScan 8800F on Windows 11 with Canon's Windows 7 software, as long as the software is installed before the scanner is plugged in; one computer where the order was mixed up never recognized the driver.",
    de: 'Besitzer nutzen den CanoScan 8800F unter Windows 11 mit Canons Windows-7-Software, sofern die Software vor dem Anschließen des Scanners installiert wird; auf einem Rechner mit falscher Reihenfolge wurde der Treiber nie erkannt.',
    fr: "Des propriétaires utilisent le CanoScan 8800F sous Windows 11 avec le logiciel Canon pour Windows 7, à condition de l'installer avant de brancher le scanner ; sur un PC où l'ordre n'a pas été respecté, le pilote n'a jamais été reconnu.",
    es: 'Hay propietarios que usan el CanoScan 8800F en Windows 11 con el software de Canon para Windows 7, siempre que se instale antes de conectar el escáner; en un equipo donde no se siguió el orden, el controlador nunca se reconoció.',
    it: "Alcuni proprietari usano il CanoScan 8800F su Windows 11 con il software Canon per Windows 7, purché venga installato prima di collegare lo scanner; su un computer in cui l'ordine non è stato rispettato il driver non è mai stato riconosciuto.",
    ja: 'CanoScan 8800F は、スキャナーを接続する前に Canon の Windows 7 用ソフトをインストールすれば Windows 11 で使えると複数のユーザーが報告しています。順番を誤ったパソコンでは、ドライバーが認識されないままでした。',
    nl: 'Eigenaren gebruiken de CanoScan 8800F op Windows 11 met Canons Windows 7-software, mits die vóór het aansluiten van de scanner wordt geïnstalleerd; op een pc waar de volgorde niet klopte, werd de driver nooit herkend.',
    pt: 'Proprietários usam o CanoScan 8800F no Windows 11 com o software da Canon para Windows 7, desde que ele seja instalado antes de conectar o scanner; em um computador em que a ordem não foi seguida, o driver nunca foi reconhecido.',
    tr: "Kullanıcılar CanoScan 8800F'i Windows 11'de Canon'un Windows 7 yazılımıyla kullanıyor; şart, yazılımı tarayıcıyı bağlamadan önce kurmak. Sıranın karıştığı bir bilgisayarda sürücü hiç tanınmadı.",
  },
  steps: {
    en: ['Leave the scanner unplugged.', "Download the Windows 7 driver and software for the CanoScan 8800F from Canon's support site and install them.", 'Only then connect the scanner by USB and start a scan.'],
    de: ['Lass den Scanner zunächst abgesteckt.', 'Lade Treiber und Software des CanoScan 8800F für Windows 7 von Canons Support-Website herunter und installiere sie.', 'Schließe den Scanner erst danach per USB an und starte einen Scan.'],
    fr: ['Laissez le scanner débranché.', "Téléchargez le pilote et le logiciel Windows 7 du CanoScan 8800F sur le site d'assistance Canon et installez-les.", 'Branchez le scanner en USB seulement ensuite, puis lancez une numérisation.'],
    es: ['Deja el escáner desconectado.', 'Descarga el controlador y el software para Windows 7 del CanoScan 8800F desde el sitio de soporte de Canon e instálalos.', 'Solo entonces conecta el escáner por USB e inicia un escaneo.'],
    it: ['Lascia lo scanner scollegato.', 'Scarica il driver e il software per Windows 7 del CanoScan 8800F dal sito di supporto Canon e installali.', 'Solo a quel punto collega lo scanner via USB e avvia una scansione.'],
    ja: ['スキャナーは接続しないでおきます。', 'Canon のサポートサイトから CanoScan 8800F の Windows 7 用ドライバーとソフトをダウンロードしてインストールします。', 'その後で初めてスキャナーを USB で接続し、スキャンを開始します。'],
    nl: ['Laat de scanner losgekoppeld.', 'Download de Windows 7-driver en -software voor de CanoScan 8800F van Canons supportsite en installeer ze.', 'Sluit de scanner pas daarna aan via USB en start een scan.'],
    pt: ['Deixe o scanner desconectado.', 'Baixe o driver e o software para Windows 7 do CanoScan 8800F no site de suporte da Canon e instale-os.', 'Só então conecte o scanner por USB e inicie uma digitalização.'],
    tr: ['Tarayıcıyı bağlamadan bekle.', "CanoScan 8800F'in Windows 7 sürücüsünü ve yazılımını Canon'un destek sitesinden indirip kur.", 'Tarayıcıyı ancak bundan sonra USB ile bağla ve taramayı başlat.'],
  },
  source: { label: 'Canon Community (USA)', url: 'https://community.usa.canon.com/t5/Scanners/CanoScan-8800F-Trouble-installing-drivers-and-software/m-p/526285' },
  reported: '2025-01',
};

// ---------------------------------------------------------------- Microsoft LifeCam

const lifecamStudioW11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'After an upgrade to Windows 11 the LifeCam Studio can end up under "Imaging Devices" with no picture; removing it together with its driver and plugging it back in fixed it for several owners, and one who saw it return used Roll Back Driver.',
    de: 'Nach dem Upgrade auf Windows 11 kann die LifeCam Studio unter „Bildbearbeitungsgeräte“ landen und kein Bild liefern; mehreren Besitzern half es, sie samt Treiber zu entfernen und neu anzustecken, ein anderer löste das wiederkehrende Problem mit „Vorheriger Treiber“.',
    fr: "Après le passage à Windows 11, la LifeCam Studio peut se retrouver dans « Périphériques d'images » sans donner d'image ; la supprimer avec son pilote puis la rebrancher a suffi à plusieurs propriétaires, et un autre, chez qui le problème revenait, a restauré le pilote précédent.",
    es: 'Tras actualizar a Windows 11, la LifeCam Studio puede quedar en «Dispositivos de imagen» sin dar imagen; a varios propietarios les funcionó eliminarla junto con su controlador y volver a conectarla, y otro al que le reaparecía el fallo revirtió al controlador anterior.',
    it: 'Dopo il passaggio a Windows 11 la LifeCam Studio può finire tra i "Dispositivi di acquisizione immagini" senza mostrare nulla; a diversi proprietari è bastato rimuoverla insieme al driver e ricollegarla, mentre un altro, a cui il problema tornava, ha ripristinato il driver precedente.',
    ja: 'Windows 11 へのアップグレード後、LifeCam Studio が「イメージング デバイス」に分類されて映らなくなることがあります。複数のユーザーはドライバーごと削除して接続し直すことで解決し、再発したユーザーは「ドライバーを元に戻す」で対処しました。',
    nl: 'Na de upgrade naar Windows 11 kan de LifeCam Studio onder "Beeldapparaten" belanden en geen beeld geven; bij meerdere eigenaren hielp het om hem samen met de driver te verwijderen en opnieuw aan te sluiten, en iemand bij wie het terugkwam zette het vorige stuurprogramma terug.',
    pt: 'Depois da atualização para o Windows 11, a LifeCam Studio pode ir parar em "Dispositivos de imagem" e ficar sem imagem; para vários proprietários bastou removê-la junto com o driver e reconectá-la, e outro, com quem o problema voltava, reverteu para o driver anterior.',
    tr: "Windows 11'e geçtikten sonra LifeCam Studio \"Görüntüleme aygıtları\" altına düşüp görüntü vermeyebiliyor; birkaç kullanıcıda sürücüsüyle birlikte kaldırıp yeniden takmak sorunu çözdü, sorunu tekrarlayan bir kullanıcı ise sürücüyü geri aldı.",
  },
  steps: {
    en: ['In Device Manager, open Imaging Devices, right-click Microsoft LifeCam Studio and choose Uninstall device.', 'Tick the option to delete the driver software and confirm.', 'Unplug the camera, wait a few seconds and plug it back in; it should now be listed under Cameras.', 'If it moves back to Imaging Devices, open its Properties › Driver and choose Roll Back Driver.'],
    de: ['Öffne im Geräte-Manager „Bildbearbeitungsgeräte“, klicke mit rechts auf Microsoft LifeCam Studio und wähle „Gerät deinstallieren“.', 'Setze das Häkchen zum Löschen der Treibersoftware und bestätige.', 'Ziehe die Kamera ab, warte ein paar Sekunden und stecke sie wieder ein; sie sollte nun unter „Kameras“ stehen.', 'Wandert sie zurück zu den Bildbearbeitungsgeräten, öffne Eigenschaften › Treiber und wähle „Vorheriger Treiber“.'],
    fr: ["Dans le Gestionnaire de périphériques, ouvrez Périphériques d'images, faites un clic droit sur Microsoft LifeCam Studio et choisissez Désinstaller l'appareil.", 'Cochez la suppression du pilote et confirmez.', 'Débranchez la caméra, attendez quelques secondes et rebranchez-la ; elle devrait maintenant figurer sous Caméras.', "Si elle retourne dans Périphériques d'images, ouvrez Propriétés › Pilote et choisissez Restaurer le pilote."],
    es: ['En el Administrador de dispositivos, abre Dispositivos de imagen, haz clic derecho en Microsoft LifeCam Studio y elige Desinstalar el dispositivo.', 'Marca la opción de eliminar el software del controlador y confirma.', 'Desconecta la cámara, espera unos segundos y vuelve a conectarla; ahora debería aparecer en Cámaras.', 'Si vuelve a Dispositivos de imagen, abre Propiedades › Controlador y elige Revertir al controlador anterior.'],
    it: ['In Gestione dispositivi apri Dispositivi di acquisizione immagini, fai clic destro su Microsoft LifeCam Studio e scegli Disinstalla dispositivo.', "Seleziona l'opzione per eliminare il software del driver e conferma.", 'Scollega la webcam, attendi qualche secondo e ricollegala: ora dovrebbe comparire in Fotocamere.', 'Se torna tra i Dispositivi di acquisizione immagini, apri Proprietà › Driver e scegli Ripristina driver.'],
    ja: ['デバイス マネージャーで「イメージング デバイス」を開き、Microsoft LifeCam Studio を右クリックして「デバイスのアンインストール」を選びます。', 'ドライバー ソフトウェアを削除するオプションにチェックを入れて確定します。', 'カメラを抜き、数秒待ってから接続し直すと、「カメラ」の下に表示されるはずです。', '再び「イメージング デバイス」に戻る場合は、プロパティ ›「ドライバー」で「ドライバーを元に戻す」を選びます。'],
    nl: ['Open in Apparaatbeheer "Beeldapparaten", klik met rechts op Microsoft LifeCam Studio en kies Apparaat verwijderen.', 'Vink aan dat de driversoftware ook verwijderd moet worden en bevestig.', 'Koppel de camera los, wacht een paar seconden en sluit hem weer aan; hij hoort nu onder Camera\'s te staan.', 'Springt hij terug naar Beeldapparaten, open dan Eigenschappen › Stuurprogramma en kies Vorig stuurprogramma.'],
    pt: ['No Gerenciador de Dispositivos, abra Dispositivos de imagem, clique com o botão direito em Microsoft LifeCam Studio e escolha Desinstalar dispositivo.', 'Marque a opção de excluir o software do driver e confirme.', 'Desconecte a câmera, espere alguns segundos e conecte-a de novo; ela deve aparecer em Câmeras.', 'Se ela voltar para Dispositivos de imagem, abra Propriedades › Driver e escolha Reverter Driver.'],
    tr: ["Aygıt Yöneticisi'nde Görüntüleme aygıtları'nı aç, Microsoft LifeCam Studio'ya sağ tıkla ve Cihazı kaldır'ı seç.", 'Sürücü yazılımını silme seçeneğini işaretleyip onayla.', 'Kamerayı çıkar, birkaç saniye bekle ve yeniden tak; artık Kameralar altında görünmeli.', "Yeniden Görüntüleme aygıtları'na dönerse Özellikler › Sürücü sekmesinde Sürücüyü Geri Al'ı seç."],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/7993402' },
  reported: '2025-01',
};

const lifecamVx3000W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'Windows 11 finds no driver by itself, but one owner got the VX-3000 working by installing the 64-bit Windows 7 driver (5.12.1.67) from the Microsoft Update Catalog by hand; in another thread a user still got an error with the catalog driver.',
    de: 'Windows 11 findet von selbst keinen Treiber, aber ein Besitzer brachte die VX-3000 mit dem manuell installierten 64-Bit-Treiber für Windows 7 (5.12.1.67) aus dem Microsoft Update-Katalog zum Laufen; in einem anderen Thread meldete ein Nutzer mit dem Katalogtreiber weiterhin einen Fehler.',
    fr: "Windows 11 ne trouve pas de pilote tout seul, mais un propriétaire a fait fonctionner la VX-3000 en installant à la main le pilote Windows 7 64 bits (5.12.1.67) du Catalogue Microsoft Update ; dans un autre fil, un utilisateur obtenait toujours une erreur avec le pilote du catalogue.",
    es: 'Windows 11 no encuentra controlador por sí solo, pero un propietario hizo funcionar la VX-3000 instalando a mano el controlador de 64 bits de Windows 7 (5.12.1.67) del Catálogo de Microsoft Update; en otro hilo, un usuario seguía recibiendo un error con el controlador del catálogo.',
    it: 'Windows 11 non trova un driver da solo, ma un proprietario ha fatto funzionare la VX-3000 installando a mano il driver a 64 bit per Windows 7 (5.12.1.67) dal Microsoft Update Catalog; in un altro thread un utente riceveva comunque un errore con il driver del catalogo.',
    ja: 'Windows 11 は自動ではドライバーを見つけられませんが、あるユーザーは Microsoft Update カタログの Windows 7 用 64 ビットドライバー（5.12.1.67）を手動でインストールして VX-3000 を動作させました。別のスレッドには、カタログのドライバーでもエラーになったという報告があります。',
    nl: 'Windows 11 vindt zelf geen driver, maar een eigenaar kreeg de VX-3000 werkend door de 64-bits Windows 7-driver (5.12.1.67) uit de Microsoft Update-catalogus handmatig te installeren; in een andere thread kreeg een gebruiker met de catalogusdriver nog steeds een fout.',
    pt: 'O Windows 11 não encontra um driver sozinho, mas um proprietário fez a VX-3000 funcionar instalando manualmente o driver de 64 bits do Windows 7 (5.12.1.67) do Catálogo do Microsoft Update; em outro tópico, um usuário continuou recebendo erro com o driver do catálogo.',
    tr: "Windows 11 kendiliğinden sürücü bulamıyor; ancak bir kullanıcı Microsoft Update Kataloğu'ndaki 64 bit Windows 7 sürücüsünü (5.12.1.67) elle kurarak VX-3000'i çalıştırdı. Başka bir başlıkta ise bir kullanıcı katalog sürücüsüyle hâlâ hata aldı.",
  },
  steps: {
    en: ['Search for "vx-3000" in the Microsoft Update Catalog (catalog.update.microsoft.com).', 'Download the AMD64 version of driver 5.12.1.67 for Windows 7, not the x86 one.', 'Extract the file into a new folder.', 'In Device Manager, right-click the VX-3000, choose Update driver and point it to that folder.'],
    de: ['Suche im Microsoft Update-Katalog (catalog.update.microsoft.com) nach „vx-3000“.', 'Lade die AMD64-Version des Treibers 5.12.1.67 für Windows 7 herunter, nicht die x86-Version.', 'Entpacke die Datei in einen neuen Ordner.', 'Klicke im Geräte-Manager mit rechts auf die VX-3000, wähle „Treiber aktualisieren“ und gib diesen Ordner an.'],
    fr: ['Cherchez « vx-3000 » dans le Catalogue Microsoft Update (catalog.update.microsoft.com).', 'Téléchargez la version AMD64 du pilote 5.12.1.67 pour Windows 7, pas la version x86.', 'Extrayez le fichier dans un nouveau dossier.', 'Dans le Gestionnaire de périphériques, faites un clic droit sur la VX-3000, choisissez Mettre à jour le pilote et indiquez ce dossier.'],
    es: ['Busca «vx-3000» en el Catálogo de Microsoft Update (catalog.update.microsoft.com).', 'Descarga la versión AMD64 del controlador 5.12.1.67 para Windows 7, no la x86.', 'Extrae el archivo en una carpeta nueva.', 'En el Administrador de dispositivos, haz clic derecho en la VX-3000, elige Actualizar controlador e indica esa carpeta.'],
    it: ['Cerca "vx-3000" nel Microsoft Update Catalog (catalog.update.microsoft.com).', 'Scarica la versione AMD64 del driver 5.12.1.67 per Windows 7, non quella x86.', 'Estrai il file in una nuova cartella.', 'In Gestione dispositivi fai clic destro sulla VX-3000, scegli Aggiorna driver e indica quella cartella.'],
    ja: ['Microsoft Update カタログ（catalog.update.microsoft.com）で「vx-3000」を検索します。', 'Windows 7 用ドライバー 5.12.1.67 の AMD64 版をダウンロードします（x86 版ではありません）。', 'ファイルを新しいフォルダーに展開します。', 'デバイス マネージャーで VX-3000 を右クリックし、「ドライバーの更新」からそのフォルダーを指定します。'],
    nl: ['Zoek op "vx-3000" in de Microsoft Update-catalogus (catalog.update.microsoft.com).', 'Download de AMD64-versie van driver 5.12.1.67 voor Windows 7, niet de x86-versie.', 'Pak het bestand uit in een nieuwe map.', 'Klik in Apparaatbeheer met rechts op de VX-3000, kies Stuurprogramma bijwerken en wijs die map aan.'],
    pt: ['Pesquise "vx-3000" no Catálogo do Microsoft Update (catalog.update.microsoft.com).', 'Baixe a versão AMD64 do driver 5.12.1.67 para Windows 7, não a x86.', 'Extraia o arquivo para uma nova pasta.', 'No Gerenciador de Dispositivos, clique com o botão direito na VX-3000, escolha Atualizar driver e indique essa pasta.'],
    tr: ['Microsoft Update Kataloğu\'nda (catalog.update.microsoft.com) "vx-3000" ara.', 'Windows 7 için 5.12.1.67 sürücüsünün AMD64 sürümünü indir; x86 olanı değil.', 'Dosyayı yeni bir klasöre çıkar.', "Aygıt Yöneticisi'nde VX-3000'e sağ tıkla, Sürücüyü güncelleştir'i seç ve bu klasörü göster."],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/6488905' },
  reported: '2022-06',
};

// ---------------------------------------------------------------- TASCAM US-2x2

const us2x2W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'TASCAM has verified the US-2x2 on Windows 11 25H2; if your DAW will not let you pick its ASIO driver, TASCAM suggests choosing "no driver" or another entry first and then switching back.',
    de: 'TASCAM hat das US-2x2 unter Windows 11 25H2 geprüft und freigegeben; lässt sich der ASIO-Treiber in der DAW nicht auswählen, empfiehlt TASCAM, erst „kein Treiber“ oder einen anderen Eintrag zu wählen und dann zurückzuwechseln.',
    fr: "TASCAM a validé l'US-2x2 sous Windows 11 25H2 ; si votre STAN refuse de sélectionner son pilote ASIO, TASCAM conseille de choisir d'abord « aucun pilote » ou une autre entrée, puis de revenir.",
    es: 'TASCAM ha verificado la US-2x2 en Windows 11 25H2; si tu DAW no deja elegir su controlador ASIO, TASCAM recomienda seleccionar primero «sin controlador» u otra opción y luego volver.',
    it: 'TASCAM ha verificato la US-2x2 su Windows 11 25H2; se la DAW non permette di scegliere il driver ASIO, TASCAM consiglia di selezionare prima "nessun driver" o un\'altra voce e poi tornare indietro.',
    ja: 'TASCAM は US-2x2 の Windows 11 25H2 での動作を確認済みです。DAW で ASIO ドライバーを選択できない場合は、いったん「ドライバーなし」など別の項目を選んでから戻すよう案内しています。',
    nl: 'TASCAM heeft de US-2x2 getest en goedgekeurd op Windows 11 25H2; laat je DAW de ASIO-driver niet kiezen, dan raadt TASCAM aan eerst "geen driver" of een andere optie te kiezen en daarna terug te schakelen.',
    pt: 'A TASCAM verificou a US-2x2 no Windows 11 25H2; se a sua DAW não deixar escolher o driver ASIO, a TASCAM sugere selecionar primeiro "sem driver" ou outra opção e depois voltar.',
    tr: "TASCAM, US-2x2'yi Windows 11 25H2'de doğruladı; DAW'ın ASIO sürücüsünü seçmene izin vermiyorsa TASCAM önce \"sürücü yok\" ya da başka bir seçeneği seçip sonra geri dönmeni öneriyor.",
  },
  source: { label: 'TASCAM: Windows 11 version 25H2 compatibility', url: 'https://tascam.jp/int/magazines/detail/2522' },
  reported: '2025-12',
};

const us2x2Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "TASCAM's macOS Tahoe compatibility list rates the US-2x2 as OK on both Intel and Apple silicon Macs.",
    de: 'TASCAMs Kompatibilitätsliste für macOS Tahoe bewertet das US-2x2 auf Intel- und Apple-Silicon-Macs mit „OK“.',
    fr: "La liste de compatibilité macOS Tahoe de TASCAM indique « OK » pour l'US-2x2, sur Mac Intel comme sur Apple silicon.",
    es: 'La lista de compatibilidad con macOS Tahoe de TASCAM marca la US-2x2 como «OK» tanto en Mac con Intel como con Apple silicon.',
    it: 'L\'elenco di compatibilità macOS Tahoe di TASCAM indica la US-2x2 come "OK" sia su Mac Intel sia su Apple silicon.',
    ja: 'TASCAM の macOS Tahoe 対応リストでは、US-2x2 は Intel Mac・Apple シリコン Mac のどちらでも「OK」とされています。',
    nl: 'TASCAMs compatibiliteitslijst voor macOS Tahoe geeft de US-2x2 een "OK" op zowel Intel- als Apple silicon-Macs.',
    pt: 'A lista de compatibilidade com o macOS Tahoe da TASCAM marca a US-2x2 como "OK" em Macs Intel e Apple silicon.',
    tr: "TASCAM'ın macOS Tahoe uyumluluk listesi US-2x2'yi hem Intel hem Apple silicon Mac'lerde \"OK\" olarak gösteriyor.",
  },
  source: { label: 'TASCAM: macOS Tahoe compatibility', url: 'https://tascam.jp/int/magazines/detail/2479' },
  reported: '2025-11',
};

// ---------------------------------------------------------------- Focusrite Saffire 6 USB (two hardware versions)

const saffire6W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'It depends on the serial number: Focusrite rates the USB 2.0 version (serials starting S2) as compatible with Windows 11 24H2, while the older USB 1.1 version (serials starting SU) is only listed with a warning because its development support has ended.',
    de: 'Es kommt auf die Seriennummer an: Die USB-2.0-Version (Seriennummer beginnt mit S2) stuft Focusrite als kompatibel mit Windows 11 24H2 ein, die ältere USB-1.1-Version (beginnt mit SU) nur mit Warnhinweis, weil ihre Entwicklung eingestellt ist.',
    fr: "Tout dépend du numéro de série : Focusrite classe la version USB 2.0 (numéros commençant par S2) comme compatible avec Windows 11 24H2, tandis que l'ancienne version USB 1.1 (commençant par SU) n'est listée qu'avec un avertissement, car son développement est arrêté.",
    es: 'Depende del número de serie: Focusrite considera la versión USB 2.0 (series que empiezan por S2) compatible con Windows 11 24H2, mientras que la antigua versión USB 1.1 (empiezan por SU) solo figura con una advertencia porque su desarrollo ha terminado.',
    it: 'Dipende dal numero di serie: Focusrite indica la versione USB 2.0 (seriali che iniziano con S2) come compatibile con Windows 11 24H2, mentre la vecchia versione USB 1.1 (iniziano con SU) è elencata solo con un avviso perché lo sviluppo è terminato.',
    ja: 'シリアル番号によって異なります。Focusrite は USB 2.0 版（S2 で始まる番号）を Windows 11 24H2 対応としていますが、旧 USB 1.1 版（SU で始まる番号）は開発サポートが終了しているため、警告付きの掲載です。',
    nl: 'Het hangt van het serienummer af: Focusrite noemt de USB 2.0-versie (begint met S2) compatibel met Windows 11 24H2, terwijl de oudere USB 1.1-versie (begint met SU) alleen met een waarschuwing vermeld staat omdat de ontwikkeling is gestopt.',
    pt: 'Depende do número de série: a Focusrite classifica a versão USB 2.0 (séries que começam com S2) como compatível com o Windows 11 24H2, enquanto a antiga versão USB 1.1 (começam com SU) só aparece com um aviso, porque o desenvolvimento dela terminou.',
    tr: 'Seri numarasına bağlı: Focusrite, USB 2.0 sürümünü (S2 ile başlayanlar) Windows 11 24H2 ile uyumlu gösteriyor; eski USB 1.1 sürümü (SU ile başlayanlar) ise geliştirme desteği bittiği için yalnızca uyarıyla listeleniyor.',
  },
  source: { label: 'Focusrite: Windows compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/14369604878738' },
  reported: '2026-12',
};

const saffire6Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Focusrite lists the USB 2.0 version (serials starting S2) as compatible with macOS 26 Tahoe and 15 Sequoia on Intel and Apple silicon, but the USB 1.1 version (serials starting SU) as not compatible with either.',
    de: 'Focusrite führt die USB-2.0-Version (Seriennummer beginnt mit S2) als kompatibel mit macOS 26 Tahoe und 15 Sequoia auf Intel und Apple Silicon, die USB-1.1-Version (beginnt mit SU) dagegen mit keinem von beiden.',
    fr: "Focusrite indique que la version USB 2.0 (numéros de série commençant par S2) est compatible avec macOS 26 Tahoe et 15 Sequoia sur Intel et Apple silicon, mais que la version USB 1.1 (commençant par SU) ne l'est avec aucun des deux.",
    es: 'Focusrite indica que la versión USB 2.0 (series que empiezan por S2) es compatible con macOS 26 Tahoe y 15 Sequoia en Intel y Apple silicon, pero que la versión USB 1.1 (empiezan por SU) no lo es con ninguno de los dos.',
    it: 'Focusrite indica la versione USB 2.0 (seriali che iniziano con S2) come compatibile con macOS 26 Tahoe e 15 Sequoia su Intel e Apple silicon, mentre la versione USB 1.1 (iniziano con SU) non lo è con nessuno dei due.',
    ja: 'Focusrite は USB 2.0 版（S2 で始まるシリアル番号）を Intel・Apple シリコンの macOS 26 Tahoe と 15 Sequoia に対応としていますが、USB 1.1 版（SU で始まる番号）はどちらにも非対応としています。',
    nl: 'Focusrite noemt de USB 2.0-versie (serienummer begint met S2) compatibel met macOS 26 Tahoe en 15 Sequoia op Intel en Apple silicon, maar de USB 1.1-versie (begint met SU) met geen van beide.',
    pt: 'A Focusrite indica a versão USB 2.0 (séries que começam com S2) como compatível com o macOS 26 Tahoe e 15 Sequoia em Intel e Apple silicon, mas a versão USB 1.1 (começam com SU) como incompatível com ambos.',
    tr: "Focusrite, USB 2.0 sürümünü (seri numarası S2 ile başlayanlar) Intel ve Apple silicon'da macOS 26 Tahoe ve 15 Sequoia ile uyumlu, USB 1.1 sürümünü (SU ile başlayanlar) ise ikisiyle de uyumsuz gösteriyor.",
  },
  source: { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754' },
  reported: '2026-12',
};

export const run20261215a: Device[] = [
  { slug: 'hp-deskjet-f4180', type: 'printers', brand: 'HP', model: 'DeskJet F4180', kind: INKJET_AIO, reports: [f4180W11] },
  { slug: 'samsung-xpress-m2070f', type: 'printers', brand: 'Samsung', model: 'Xpress M2070F', kind: LASER_AIO, reports: [m2070fW11] },
  { slug: 'brother-hl-3140cw', type: 'printers', brand: 'Brother', model: 'HL-3140CW', kind: COLOR_LED, reports: [hl3140W11] },
  { slug: 'canon-imageclass-lbp6030w', type: 'printers', brand: 'Canon', model: 'imageCLASS LBP6030w', kind: LASER, reports: [lbp6030wW11] },
  { slug: 'epson-lx-310', type: 'printers', brand: 'Epson', model: 'LX-310', kind: DOT_MATRIX, reports: [lx310W11] },
  epsonInkTank('epson-l5190', 'L5190'),
  canonPixma('canon-pixma-mp287', 'PIXMA MP287', canonMacCups('PIXMA MP287')),
  { slug: 'microsoft-lifecam-studio', type: 'webcams', brand: 'Microsoft', model: 'LifeCam Studio', kind: WEBCAM_KIND, reports: [lifecamStudioW11] },
  { slug: 'microsoft-lifecam-vx-3000', type: 'webcams', brand: 'Microsoft', model: 'LifeCam VX-3000', kind: WEBCAM_KIND, reports: [lifecamVx3000W11] },
  { slug: 'tascam-us-2x2', type: 'audio', brand: 'TASCAM', model: 'US-2x2', kind: AUDIO_KIND, reports: [us2x2W11, us2x2Mac] },
  { slug: 'focusrite-itrack-solo', type: 'audio', brand: 'Focusrite', model: 'iTrack Solo', kind: AUDIO_KIND, reports: [focusriteW11('iTrack Solo'), scarlett3Mac('iTrack Solo')] },
  { slug: 'focusrite-saffire-6-usb', type: 'audio', brand: 'Focusrite', model: 'Saffire 6 USB', kind: AUDIO_KIND, reports: [saffire6W11, saffire6Mac] },
];

export const run20261215aExtra: Record<string, Report[]> = {
  'canon-canoscan-8800f': [canoscan8800fW11],
};
