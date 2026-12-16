// Run 2026-12-16a: Canon PIXMA MG7120 / iP4820 / MX340, Epson Stylus Photo 1500W and Perfection V550, Brother MFC-9970CDW
// on Windows 11; Canon PIXMA MP237 / MG5670, Samsung SCX-4623F and HP M1212nf on macOS; TASCAM US-1x2, Zoom UAC-2,
// Focusrite Clarett USB, Logitech C310.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND, canonMacCups, canonMacUnsupported, canonPixma } from './devices-2026-12-13b';
import { focusriteW11 } from './devices-2026-12-14b';

const INKJET_AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const PHOTO_PRINTER: Localized<string> = { en: 'Photo inkjet printer', de: 'Foto-Tintenstrahldrucker', fr: "Imprimante photo à jet d'encre", es: 'Impresora fotográfica de inyección de tinta', it: "Stampante fotografica a getto d'inchiostro", ja: 'インクジェットフォトプリンター', nl: 'Foto-inkjetprinter', pt: 'Impressora fotográfica jato de tinta', tr: 'Mürekkep püskürtmeli fotoğraf yazıcısı' };
const LASER_AIO: Localized<string> = { en: 'Laser all-in-one', de: 'Laser-Multifunktionsgerät', fr: 'Multifonction laser', es: 'Multifunción láser', it: 'Multifunzione laser', ja: 'レーザー複合機', nl: 'Laser-all-in-one', pt: 'Multifuncional a laser', tr: 'Lazer çok fonksiyonlu' };
const FLATBED: Localized<string> = { en: 'Flatbed photo and film scanner', de: 'Flachbettscanner für Fotos und Film', fr: 'Scanner à plat photo et film', es: 'Escáner plano de fotos y película', it: 'Scanner piano per foto e pellicola', ja: '写真・フィルム対応フラットベッドスキャナー', nl: 'Flatbedscanner voor foto en film', pt: 'Scanner de mesa para fotos e filmes', tr: 'Fotoğraf ve film için düz yataklı tarayıcı' };

// ---------------------------------------------------------------- Canon PIXMA, Windows 11

const mg7120W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Windows 11 first showed "driver is unavailable" for the MG7120, but the owner got it working by removing the printer and installing Canon's Windows 10 driver package with the USB cable unplugged until the installer asked for it.`,
    de: `Windows 11 meldete für den MG7120 zunächst „Treiber ist nicht verfügbar“; der Besitzer brachte ihn zum Laufen, indem er den Drucker entfernte und Canons Windows-10-Treiberpaket installierte, das USB-Kabel aber erst auf Aufforderung anschloss.`,
    fr: `Windows 11 signalait d'abord un pilote indisponible pour la MG7120 ; son propriétaire l'a fait fonctionner en supprimant l'imprimante puis en installant le pack de pilotes Windows 10 de Canon, le câble USB n'étant branché qu'à la demande du programme.`,
    es: `Windows 11 indicaba al principio que el controlador de la MG7120 no estaba disponible, pero su dueño la hizo funcionar quitando la impresora e instalando el paquete de controladores de Windows 10 de Canon, sin conectar el cable USB hasta que el instalador lo pidió.`,
    it: `All'inizio Windows 11 segnalava il driver della MG7120 come non disponibile, ma il proprietario l'ha fatta funzionare rimuovendo la stampante e installando il pacchetto driver Canon per Windows 10, collegando il cavo USB solo su richiesta del programma.`,
    ja: `Windows 11 では当初 MG7120 の「ドライバーは利用できません」と表示されましたが、プリンターを一度削除し、USB ケーブルを外した状態で Canon の Windows 10 用ドライバーパッケージを実行し、指示が出てから接続することで使えるようになったと所有者が報告しています。`,
    nl: `Windows 11 meldde eerst dat het stuurprogramma voor de MG7120 niet beschikbaar was; de eigenaar kreeg hem werkend door de printer te verwijderen en Canons Windows 10-driverpakket te installeren, met de USB-kabel los tot het installatieprogramma erom vroeg.`,
    pt: `O Windows 11 mostrava no início que o driver da MG7120 não estava disponível, mas o dono a fez funcionar removendo a impressora e instalando o pacote de drivers da Canon para Windows 10, com o cabo USB desconectado até o instalador pedir.`,
    tr: `Windows 11 başta MG7120 için "sürücü kullanılamıyor" diyordu; kullanıcı yazıcıyı kaldırıp Canon'un Windows 10 sürücü paketini, USB kablosunu ancak kurulum isteyince takarak yükleyince yazıcı çalıştı.`,
  },
  steps: {
    en: ['Disconnect the printer, then remove "MG7100 series" in Settings › Printers & scanners.', `Download the full Windows 10 (64-bit) driver package from Canon's MG7120 support page and run it.`, 'Connect the USB cable and switch the printer on only when the installer asks.'],
    de: ['Drucker abziehen und „MG7100 series“ unter Einstellungen › Drucker und Scanner entfernen.', 'Das vollständige Windows-10-Treiberpaket (64 Bit) von Canons MG7120-Supportseite herunterladen und ausführen.', 'USB-Kabel erst anschließen und den Drucker erst einschalten, wenn das Installationsprogramm dazu auffordert.'],
    fr: [`Débranchez l'imprimante, puis supprimez « MG7100 series » dans Paramètres › Imprimantes et scanners.`, `Téléchargez le pack de pilotes complet Windows 10 (64 bits) sur la page d'assistance MG7120 de Canon et lancez-le.`, `Ne branchez le câble USB et n'allumez l'imprimante que lorsque le programme le demande.`],
    es: ['Desconecta la impresora y quita «MG7100 series» en Configuración › Impresoras y escáneres.', 'Descarga el paquete completo de controladores de Windows 10 (64 bits) de la página de soporte de la MG7120 de Canon y ejecútalo.', 'Conecta el cable USB y enciende la impresora solo cuando el instalador lo pida.'],
    it: ['Scollega la stampante e rimuovi "MG7100 series" in Impostazioni › Stampanti e scanner.', 'Scarica il pacchetto driver completo per Windows 10 (64 bit) dalla pagina di supporto Canon della MG7120 e avvialo.', 'Collega il cavo USB e accendi la stampante solo quando il programma lo richiede.'],
    ja: ['プリンターの接続を外し、「設定 › プリンターとスキャナー」で「MG7100 series」を削除します。', 'Canon の MG7120 サポートページから Windows 10（64 ビット）用の完全版ドライバーパッケージをダウンロードして実行します。', 'インストーラーの指示が出てから USB ケーブルを接続し、プリンターの電源を入れます。'],
    nl: ['Koppel de printer los en verwijder "MG7100 series" bij Instellingen › Printers en scanners.', 'Download het volledige Windows 10-driverpakket (64-bits) van Canons MG7120-supportpagina en voer het uit.', 'Sluit de USB-kabel pas aan en zet de printer pas aan als het installatieprogramma erom vraagt.'],
    pt: ['Desconecte a impressora e remova "MG7100 series" em Configurações › Impressoras e scanners.', 'Baixe o pacote completo de drivers para Windows 10 (64 bits) na página de suporte da MG7120 da Canon e execute-o.', 'Conecte o cabo USB e ligue a impressora só quando o instalador pedir.'],
    tr: ['Yazıcının bağlantısını kes, Ayarlar › Yazıcılar ve tarayıcılar bölümünden "MG7100 series" kaydını kaldır.', `Canon'un MG7120 destek sayfasından tam Windows 10 (64 bit) sürücü paketini indirip çalıştır.`, 'USB kablosunu ancak kurulum isteyince tak ve yazıcıyı o zaman aç.'],
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/Couldn-t-get-Pixma-MG7120-working-on-new-laptop-under-Windows-11/td-p/404382' },
  reported: '2023-01',
};

const ip4820W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Canon has retired the iP4820 and has no Windows 11 driver; one owner found the Windows 10 driver failed on one Windows 11 laptop but worked on another, so it is worth trying but not guaranteed.`,
    de: `Canon hat den iP4820 eingestellt und bietet keinen Windows-11-Treiber; bei einem Besitzer versagte der Windows-10-Treiber auf einem Windows-11-Laptop, lief aber auf einem anderen – ein Versuch lohnt sich, garantiert ist es nicht.`,
    fr: `Canon a retiré l'iP4820 et ne propose pas de pilote Windows 11 ; chez un propriétaire, le pilote Windows 10 a échoué sur un portable Windows 11 mais fonctionné sur un autre : à essayer, sans garantie.`,
    es: `Canon retiró la iP4820 y no ofrece controlador para Windows 11; a un propietario el controlador de Windows 10 le falló en un portátil con Windows 11 pero le funcionó en otro, así que merece la pena probarlo, aunque sin garantías.`,
    it: `Canon ha ritirato la iP4820 e non offre un driver per Windows 11; a un proprietario il driver per Windows 10 non è andato su un portatile Windows 11 ma ha funzionato su un altro: vale la pena provare, senza garanzie.`,
    ja: `Canon は iP4820 のサポートを終了しており、Windows 11 用ドライバーはありません。ある所有者の場合、Windows 10 用ドライバーは 1 台の Windows 11 ノートパソコンでは動かず、別の 1 台では動いたため、試す価値はありますが確実ではありません。`,
    nl: `Canon heeft de iP4820 uitgefaseerd en biedt geen Windows 11-driver; bij één eigenaar werkte de Windows 10-driver niet op de ene Windows 11-laptop maar wel op een andere, dus proberen loont, maar zonder garantie.`,
    pt: `A Canon aposentou a iP4820 e não oferece driver para Windows 11; para um dono, o driver do Windows 10 falhou em um notebook com Windows 11, mas funcionou em outro, então vale tentar, sem garantia.`,
    tr: `Canon iP4820'nin desteğini bitirdi ve Windows 11 sürücüsü sunmuyor; bir kullanıcıda Windows 10 sürücüsü bir Windows 11 dizüstünde çalışmadı, başka birinde çalıştı. Denemeye değer ama garantisi yok.`,
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/PIXMA-iP4820-Windows-11-Driver/m-p/440176' },
  reported: '2023-11',
};

const mx340W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `There is no Windows 11 driver for the MX340, but an owner who lost printing after the upgrade got it back by reinstalling Canon's Windows 10 driver; another user's installer never found the printer, and scanning is not covered.`,
    de: `Für den MX340 gibt es keinen Windows-11-Treiber, aber ein Besitzer, der nach dem Upgrade nicht mehr drucken konnte, behob das durch Neuinstallation von Canons Windows-10-Treiber; bei einem anderen fand das Installationsprogramm den Drucker nicht, und Scannen wird nicht behandelt.`,
    fr: `Il n'y a pas de pilote Windows 11 pour la MX340, mais un propriétaire privé d'impression après la mise à niveau l'a rétablie en réinstallant le pilote Windows 10 de Canon ; chez un autre, le programme n'a jamais trouvé l'imprimante, et la numérisation n'est pas abordée.`,
    es: `No hay controlador de Windows 11 para la MX340, pero un propietario que dejó de poder imprimir tras actualizar lo solucionó reinstalando el controlador de Windows 10 de Canon; a otro usuario el instalador nunca le detectó la impresora, y no se habla del escaneo.`,
    it: `Non esiste un driver per Windows 11 per la MX340, ma un proprietario che non riusciva più a stampare dopo l'aggiornamento ha risolto reinstallando il driver Canon per Windows 10; a un altro utente il programma non ha mai trovato la stampante, e la scansione non è trattata.`,
    ja: `MX340 の Windows 11 用ドライバーはありませんが、アップグレード後に印刷できなくなった所有者は Canon の Windows 10 用ドライバーを入れ直して印刷できるようになりました。一方、インストーラーがプリンターを検出しなかったユーザーもおり、スキャンについての記載はありません。`,
    nl: `Er is geen Windows 11-driver voor de MX340, maar een eigenaar die na de upgrade niet meer kon printen, loste dat op door Canons Windows 10-driver opnieuw te installeren; bij een ander vond het installatieprogramma de printer nooit, en scannen komt niet aan bod.`,
    pt: `Não há driver de Windows 11 para a MX340, mas um dono que ficou sem imprimir após a atualização resolveu reinstalando o driver da Canon para Windows 10; para outro usuário, o instalador nunca encontrou a impressora, e a digitalização não é abordada.`,
    tr: `MX340 için Windows 11 sürücüsü yok; ancak yükseltme sonrası yazdıramayan bir kullanıcı Canon'un Windows 10 sürücüsünü yeniden kurunca sorun çözüldü. Başka bir kullanıcıda kurulum programı yazıcıyı bulamadı; taramadan söz edilmiyor.`,
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/MX340-and-Windows-11/m-p/357376' },
  reported: '2022-02',
};

// ---------------------------------------------------------------- Epson, Windows 11

const photo1500wW11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `After a Windows 11 update this Wi-Fi printer showed "driver is unavailable"; running the driver installer from Epson's site found it on the network, reinstalled it and fixed the problem for the owner.`,
    de: `Nach einem Windows-11-Update meldete dieser WLAN-Drucker „Treiber ist nicht verfügbar“; das Treiber-Installationsprogramm von Epsons Website fand ihn im Netzwerk, richtete ihn neu ein und behob das Problem des Besitzers.`,
    fr: `Après une mise à jour de Windows 11, cette imprimante Wi-Fi affichait un pilote indisponible ; le programme d'installation du site d'Epson l'a trouvée sur le réseau, l'a réinstallée et a réglé le problème du propriétaire.`,
    es: `Tras una actualización de Windows 11, esta impresora Wi-Fi mostraba que el controlador no estaba disponible; el instalador del sitio de Epson la encontró en la red, la reinstaló y resolvió el problema del propietario.`,
    it: `Dopo un aggiornamento di Windows 11 questa stampante Wi-Fi risultava con driver non disponibile; il programma di installazione dal sito Epson l'ha trovata in rete, l'ha reinstallata e ha risolto il problema del proprietario.`,
    ja: `Windows 11 の更新後、この Wi-Fi プリンターは「ドライバーは利用できません」と表示されましたが、Epson のサイトのドライバーインストーラーがネットワーク上で検出して入れ直し、所有者の問題は解決しました。`,
    nl: `Na een Windows 11-update meldde deze wifi-printer dat het stuurprogramma niet beschikbaar was; het installatieprogramma van Epsons site vond hem op het netwerk, installeerde hem opnieuw en loste het probleem van de eigenaar op.`,
    pt: `Após uma atualização do Windows 11, esta impressora Wi-Fi mostrava driver indisponível; o instalador do site da Epson a encontrou na rede, reinstalou-a e resolveu o problema do dono.`,
    tr: `Bir Windows 11 güncellemesinden sonra bu Wi-Fi yazıcı "sürücü kullanılamıyor" uyarısı verdi; Epson'un sitesindeki sürücü kurulumu yazıcıyı ağda bulup yeniden kurdu ve kullanıcının sorunu çözüldü.`,
  },
  steps: {
    en: [`Download the printer driver for the Stylus Photo 1500W from Epson's support site.`, 'Make sure the printer is on and joined to the same Wi-Fi network as the PC.', 'Run the installer and let it find the printer on the network.'],
    de: ['Den Druckertreiber für den Stylus Photo 1500W von Epsons Support-Website herunterladen.', 'Sicherstellen, dass der Drucker eingeschaltet und im selben WLAN wie der PC ist.', 'Das Installationsprogramm starten und den Drucker im Netzwerk suchen lassen.'],
    fr: [`Téléchargez le pilote de la Stylus Photo 1500W sur le site d'assistance d'Epson.`, `Vérifiez que l'imprimante est allumée et sur le même réseau Wi-Fi que le PC.`, `Lancez le programme et laissez-le trouver l'imprimante sur le réseau.`],
    es: ['Descarga el controlador de la Stylus Photo 1500W del sitio de soporte de Epson.', 'Comprueba que la impresora está encendida y en la misma red Wi-Fi que el PC.', 'Ejecuta el instalador y deja que encuentre la impresora en la red.'],
    it: ['Scarica il driver della Stylus Photo 1500W dal sito di supporto Epson.', 'Verifica che la stampante sia accesa e sulla stessa rete Wi-Fi del PC.', `Avvia il programma di installazione e lascia che trovi la stampante in rete.`],
    ja: ['Epson のサポートサイトから Stylus Photo 1500W 用のプリンタードライバーをダウンロードします。', 'プリンターの電源が入り、パソコンと同じ Wi-Fi に接続されていることを確認します。', 'インストーラーを実行し、ネットワーク上のプリンターを検出させます。'],
    nl: ['Download de printerdriver voor de Stylus Photo 1500W van Epsons supportsite.', 'Controleer of de printer aanstaat en op hetzelfde wifi-netwerk zit als de pc.', 'Start het installatieprogramma en laat het de printer op het netwerk zoeken.'],
    pt: ['Baixe o driver da Stylus Photo 1500W no site de suporte da Epson.', 'Confira se a impressora está ligada e na mesma rede Wi-Fi do PC.', 'Execute o instalador e deixe-o encontrar a impressora na rede.'],
    tr: [`Stylus Photo 1500W yazıcı sürücüsünü Epson'un destek sitesinden indir.`, 'Yazıcının açık olduğundan ve bilgisayarla aynı Wi-Fi ağında bulunduğundan emin ol.', 'Kurulumu çalıştır ve yazıcıyı ağda bulmasını bekle.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/4016089/epson78f216-(epson-stylus-photo-1500)-driver-is-un?forum=windows-all' },
  reported: '2024-06',
};

const v550W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Epson Scan stopped working for a V550 owner after the move to Windows 11, then ran again, negatives included, once Microsoft's free Windows Scan app was installed; other V550 owners report Epson Scan problems that stayed unsolved.`,
    de: `Bei einem V550-Besitzer versagte Epson Scan nach dem Umstieg auf Windows 11 und lief samt Negativscans wieder, nachdem Microsofts kostenlose App „Windows Scan“ installiert war; andere V550-Besitzer berichten von ungelösten Problemen mit Epson Scan.`,
    fr: `Chez un propriétaire de V550, Epson Scan ne marchait plus après le passage à Windows 11, puis a refonctionné, négatifs compris, une fois l'app gratuite Windows Scan de Microsoft installée ; d'autres signalent des problèmes d'Epson Scan restés sans solution.`,
    es: `A un propietario de la V550 Epson Scan le dejó de funcionar al pasar a Windows 11 y volvió a ir, negativos incluidos, tras instalar la app gratuita Windows Scan de Microsoft; otros dueños de la V550 cuentan problemas con Epson Scan que siguen sin solución.`,
    it: `A un proprietario di V550 Epson Scan ha smesso di funzionare dopo il passaggio a Windows 11 ed è ripartito, negativi compresi, una volta installata l'app gratuita Windows Scan di Microsoft; altri possessori di V550 segnalano problemi con Epson Scan rimasti irrisolti.`,
    ja: `ある V550 の所有者は、Windows 11 への移行後に Epson Scan が動かなくなりましたが、Microsoft の無料アプリ「Windows スキャン」を入れたところ、ネガフィルムも含めて再び使えるようになりました。ただし、Epson Scan の問題が解決しないままの V550 所有者もいます。`,
    nl: `Bij een V550-eigenaar stopte Epson Scan na de overstap naar Windows 11, en het werkte weer, ook voor negatieven, nadat Microsofts gratis app Windows Scan was geïnstalleerd; andere V550-eigenaren melden problemen met Epson Scan die onopgelost bleven.`,
    pt: `Para um dono do V550, o Epson Scan parou após a mudança para o Windows 11 e voltou a funcionar, inclusive com negativos, depois de instalado o app gratuito Windows Scan da Microsoft; outros donos do V550 relatam problemas com o Epson Scan que continuaram sem solução.`,
    tr: `Bir V550 sahibinde Epson Scan, Windows 11'e geçince çalışmaz oldu; Microsoft'un ücretsiz Windows Tarayıcı uygulaması kurulunca negatif tarama dahil yeniden çalıştı. Başka V550 sahipleri ise Epson Scan sorunlarının çözülmediğini bildiriyor.`,
  },
  steps: {
    en: ['Install the free Windows Scan app from the Microsoft Store.', 'Connect and switch on the scanner, then start Epson Scan again.', 'If Epson Scan still fails, try scanning from the Windows Scan app itself.'],
    de: ['Die kostenlose App „Windows Scan“ aus dem Microsoft Store installieren.', 'Scanner anschließen und einschalten, dann Epson Scan erneut starten.', 'Falls Epson Scan weiterhin versagt, direkt mit der App „Windows Scan“ scannen.'],
    fr: [`Installez l'app gratuite Windows Scan depuis le Microsoft Store.`, 'Branchez et allumez le scanner, puis relancez Epson Scan.', `Si Epson Scan échoue encore, essayez de numériser directement avec l'app Windows Scan.`],
    es: ['Instala la app gratuita Windows Scan desde Microsoft Store.', 'Conecta y enciende el escáner y vuelve a abrir Epson Scan.', 'Si Epson Scan sigue fallando, prueba a escanear con la propia app Windows Scan.'],
    it: [`Installa l'app gratuita Windows Scan dal Microsoft Store.`, 'Collega e accendi lo scanner, poi riapri Epson Scan.', `Se Epson Scan non va ancora, prova a scansionare con l'app Windows Scan stessa.`],
    ja: ['Microsoft Store から無料の「Windows スキャン」アプリをインストールします。', 'スキャナーを接続して電源を入れ、Epson Scan をもう一度起動します。', 'それでも Epson Scan が動かない場合は、「Windows スキャン」アプリから直接スキャンしてみてください。'],
    nl: ['Installeer de gratis app Windows Scan uit de Microsoft Store.', 'Sluit de scanner aan, zet hem aan en start Epson Scan opnieuw.', 'Werkt Epson Scan nog steeds niet, probeer dan te scannen met de app Windows Scan zelf.'],
    pt: ['Instale o app gratuito Windows Scan pela Microsoft Store.', 'Conecte e ligue o scanner e abra o Epson Scan de novo.', 'Se o Epson Scan ainda falhar, tente digitalizar pelo próprio app Windows Scan.'],
    tr: [`Microsoft Store'dan ücretsiz Windows Tarayıcı uygulamasını kur.`, `Tarayıcıyı bağlayıp aç, ardından Epson Scan'i yeniden başlat.`, 'Epson Scan yine çalışmazsa doğrudan Windows Tarayıcı uygulamasıyla taramayı dene.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/4006209/solution-for-epson-scanner-no-longer-works-after-w?page=5' },
  reported: '2025-03',
};

// ---------------------------------------------------------------- Brother, Windows 11 24H2 scanner driver

const BROTHER_24H2 = { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/3931187/win-11-ver-24h2-causing-brother-scanning-driver-in' };

const brother24h2Steps: Localized<string[]> = {
  en: [`Install Brother's full driver package as usual, even if the scanner part fails.`, 'In Device Manager › Imaging devices, right-click the Brother and choose Disable device.', 'Right-click it again: Update driver › Browse my computer › Let me pick from a list, select your model and click Next.', 'Enable the device again if it is still disabled, restart the PC and scan from ControlCenter4.'],
  de: ['Brothers komplettes Treiberpaket wie gewohnt installieren, auch wenn der Scannerteil fehlschlägt.', 'Im Geräte-Manager unter „Bildverarbeitungsgeräte“ das Brother-Gerät per Rechtsklick deaktivieren.', 'Erneut rechtsklicken: Treiber aktualisieren › Auf meinem Computer suchen › Aus einer Liste auswählen, das Modell markieren und auf „Weiter“ klicken.', 'Das Gerät wieder aktivieren, falls nötig, den PC neu starten und über ControlCenter4 scannen.'],
  fr: ['Installez normalement le pack de pilotes complet de Brother, même si la partie scanner échoue.', `Dans le Gestionnaire de périphériques, section Périphériques d'images, faites un clic droit sur le Brother et désactivez-le.`, 'Nouveau clic droit : Mettre à jour le pilote › Parcourir mon ordinateur › Choisir dans une liste, sélectionnez votre modèle puis Suivant.', `Réactivez l'appareil si besoin, redémarrez le PC et numérisez depuis ControlCenter4.`],
  es: ['Instala el paquete completo de controladores de Brother como siempre, aunque falle la parte del escáner.', 'En el Administrador de dispositivos, en Dispositivos de imagen, haz clic derecho en el Brother y desactívalo.', 'Haz clic derecho de nuevo: Actualizar controlador › Buscar en mi equipo › Elegir en una lista, selecciona tu modelo y pulsa Siguiente.', 'Vuelve a activar el dispositivo si sigue desactivado, reinicia el PC y escanea desde ControlCenter4.'],
  it: ['Installa normalmente il pacchetto driver completo di Brother, anche se la parte scanner fallisce.', 'In Gestione dispositivi, tra i dispositivi di acquisizione immagini, fai clic destro sul Brother e disabilitalo.', 'Di nuovo clic destro: Aggiorna driver › Cerca nel computer › Scegli da un elenco, seleziona il tuo modello e premi Avanti.', 'Riabilita il dispositivo se è ancora disabilitato, riavvia il PC e scansiona da ControlCenter4.'],
  ja: ['スキャナー部分が失敗しても構わないので、Brother のフルドライバーパッケージを通常どおりインストールします。', 'デバイスマネージャーの「イメージング デバイス」で Brother を右クリックし、無効にします。', 'もう一度右クリックし、「ドライバーの更新 › コンピューターを参照 › 一覧から選択」で機種名を選んで「次へ」をクリックします。', '無効のままなら有効に戻し、パソコンを再起動して ControlCenter4 からスキャンします。'],
  nl: ['Installeer Brothers volledige driverpakket zoals gewoonlijk, ook als het scannergedeelte mislukt.', 'Klik in Apparaatbeheer bij de beeldapparaten met rechts op de Brother en schakel hem uit.', 'Klik opnieuw met rechts: Stuurprogramma bijwerken › Op mijn computer zoeken › Kiezen uit een lijst, selecteer je model en klik op Volgende.', 'Schakel het apparaat zo nodig weer in, start de pc opnieuw op en scan via ControlCenter4.'],
  pt: ['Instale normalmente o pacote completo de drivers da Brother, mesmo que a parte do scanner falhe.', 'No Gerenciador de Dispositivos, em Dispositivos de imagem, clique com o botão direito no Brother e desative-o.', 'Clique de novo com o botão direito: Atualizar driver › Procurar no computador › Escolher em uma lista, selecione seu modelo e clique em Avançar.', 'Reative o dispositivo se ainda estiver desativado, reinicie o PC e digitalize pelo ControlCenter4.'],
  tr: [`Tarayıcı kısmı başarısız olsa bile Brother'ın tam sürücü paketini her zamanki gibi kur.`, `Aygıt Yöneticisi › Görüntüleme aygıtları altında Brother'a sağ tıkla ve devre dışı bırak.`, 'Yeniden sağ tıkla: Sürücüyü güncelleştir › Bilgisayarıma gözat › Listeden seçmeme izin ver; modelini seçip İleri de.', `Aygıt hâlâ devre dışıysa yeniden etkinleştir, bilgisayarı yeniden başlat ve ControlCenter4'ten tara.`],
};

const mfcL2710W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `On Windows 11 24H2 the scanner part of Brother's driver setup can fail while printing installs normally; a user got scanning back on the MFC-L2710DW by re-selecting the scanner driver in Device Manager.`,
    de: `Unter Windows 11 24H2 kann der Scannerteil von Brothers Treiberinstallation scheitern, während das Drucken normal eingerichtet wird; ein Nutzer brachte das Scannen am MFC-L2710DW zurück, indem er den Scannertreiber im Geräte-Manager neu auswählte.`,
    fr: `Sous Windows 11 24H2, la partie scanner de l'installation Brother peut échouer alors que l'impression s'installe normalement ; un utilisateur a rétabli la numérisation sur la MFC-L2710DW en resélectionnant le pilote du scanner dans le Gestionnaire de périphériques.`,
    es: `En Windows 11 24H2 puede fallar la parte del escáner al instalar los controladores de Brother aunque la impresión se instale bien; un usuario recuperó el escaneo en la MFC-L2710DW volviendo a elegir el controlador del escáner en el Administrador de dispositivos.`,
    it: `Su Windows 11 24H2 la parte scanner dell'installazione Brother può fallire mentre la stampa si installa normalmente; un utente ha ripristinato la scansione sulla MFC-L2710DW riselezionando il driver dello scanner in Gestione dispositivi.`,
    ja: `Windows 11 24H2 では、印刷は正常に設定できても Brother のスキャナードライバーの導入だけが失敗することがあります。あるユーザーはデバイスマネージャーでスキャナードライバーを選び直し、MFC-L2710DW のスキャンを復旧させました。`,
    nl: `Op Windows 11 24H2 kan het scannergedeelte van Brothers driverinstallatie mislukken terwijl printen normaal wordt ingesteld; een gebruiker kreeg het scannen op de MFC-L2710DW terug door de scannerdriver in Apparaatbeheer opnieuw te kiezen.`,
    pt: `No Windows 11 24H2, a parte do scanner da instalação da Brother pode falhar mesmo com a impressão instalada normalmente; um usuário recuperou a digitalização na MFC-L2710DW escolhendo de novo o driver do scanner no Gerenciador de Dispositivos.`,
    tr: `Windows 11 24H2'de yazdırma sorunsuz kurulurken Brother kurulumunun tarayıcı kısmı başarısız olabiliyor; bir kullanıcı Aygıt Yöneticisi'nde tarayıcı sürücüsünü yeniden seçerek MFC-L2710DW'de taramayı geri getirdi.`,
  },
  steps: brother24h2Steps,
  source: BROTHER_24H2,
  reported: '2025-01',
};

const mfc9970W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Scanning broke on an MFC-9970CDW after the Windows 11 24H2 upgrade and a normal reinstall did not help; the owner fixed it by disabling the scanner in Device Manager and picking its Brother driver again by hand.`,
    de: `Nach dem Upgrade auf Windows 11 24H2 fiel bei einem MFC-9970CDW das Scannen aus, und eine normale Neuinstallation half nicht; der Besitzer löste es, indem er den Scanner im Geräte-Manager deaktivierte und den Brother-Treiber von Hand neu auswählte.`,
    fr: `La numérisation a cessé sur une MFC-9970CDW après le passage à Windows 11 24H2 et une réinstallation classique n'a rien changé ; le propriétaire a réglé le problème en désactivant le scanner dans le Gestionnaire de périphériques et en choisissant à nouveau le pilote Brother à la main.`,
    es: `Una MFC-9970CDW dejó de escanear tras actualizar a Windows 11 24H2 y reinstalar como siempre no sirvió; el propietario lo arregló desactivando el escáner en el Administrador de dispositivos y eligiendo de nuevo a mano el controlador de Brother.`,
    it: `Una MFC-9970CDW ha smesso di scansionare dopo l'aggiornamento a Windows 11 24H2 e la normale reinstallazione non è servita; il proprietario ha risolto disabilitando lo scanner in Gestione dispositivi e riscegliendo a mano il driver Brother.`,
    ja: `Windows 11 24H2 への更新後、MFC-9970CDW でスキャンができなくなり、通常の再インストールでは直りませんでした。所有者はデバイスマネージャーでスキャナーを無効にし、Brother のドライバーを手動で選び直して解決しています。`,
    nl: `Na de upgrade naar Windows 11 24H2 kon een MFC-9970CDW niet meer scannen en gewoon opnieuw installeren hielp niet; de eigenaar loste het op door de scanner in Apparaatbeheer uit te schakelen en de Brother-driver handmatig opnieuw te kiezen.`,
    pt: `Uma MFC-9970CDW parou de digitalizar após a atualização para o Windows 11 24H2 e a reinstalação comum não ajudou; o dono resolveu desativando o scanner no Gerenciador de Dispositivos e escolhendo de novo, manualmente, o driver da Brother.`,
    tr: `Windows 11 24H2 yükseltmesinden sonra bir MFC-9970CDW tarayamaz oldu ve normal yeniden kurulum işe yaramadı; kullanıcı Aygıt Yöneticisi'nde tarayıcıyı devre dışı bırakıp Brother sürücüsünü elle yeniden seçerek çözdü.`,
  },
  steps: brother24h2Steps,
  source: BROTHER_24H2,
  reported: '2025-01',
};

const mfc7360nW11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `With Memory Integrity on, Windows 11 blocked Brother's old BrUsbSib.sys file during setup, but an MFC-7360N owner could still print after adding the printer by hand in Control Panel, although Windows keeps showing a driver error.`,
    de: `Bei aktiver Speicherintegrität blockierte Windows 11 Brothers alte Datei BrUsbSib.sys bei der Einrichtung; ein MFC-7360N-Besitzer konnte trotzdem drucken, nachdem er den Drucker in der Systemsteuerung von Hand hinzugefügt hatte, auch wenn Windows weiter einen Treiberfehler anzeigt.`,
    fr: `Avec l'intégrité de la mémoire activée, Windows 11 a bloqué l'ancien fichier BrUsbSib.sys de Brother pendant l'installation ; un propriétaire de MFC-7360N a tout de même pu imprimer après avoir ajouté l'imprimante à la main dans le Panneau de configuration, malgré une erreur de pilote toujours affichée.`,
    es: `Con la integridad de memoria activada, Windows 11 bloqueó el antiguo archivo BrUsbSib.sys de Brother durante la instalación, pero el dueño de una MFC-7360N pudo imprimir tras añadir la impresora a mano en el Panel de control, aunque Windows sigue mostrando un error de controlador.`,
    it: `Con l'integrità della memoria attiva, Windows 11 ha bloccato il vecchio file BrUsbSib.sys di Brother durante l'installazione, ma il proprietario di una MFC-7360N è riuscito a stampare aggiungendo la stampante a mano dal Pannello di controllo, anche se Windows mostra ancora un errore del driver.`,
    ja: `メモリ整合性を有効にした Windows 11 では、セットアップ中に Brother の古いファイル BrUsbSib.sys がブロックされました。それでも MFC-7360N の所有者は、コントロールパネルから手動でプリンターを追加して印刷できています。ただし、ドライバーのエラー表示は残ります。`,
    nl: `Met geheugenintegriteit aan blokkeerde Windows 11 Brothers oude bestand BrUsbSib.sys tijdens de installatie, maar een MFC-7360N-eigenaar kon toch printen nadat hij de printer handmatig via het Configuratiescherm had toegevoegd, al blijft Windows een driverfout tonen.`,
    pt: `Com a integridade da memória ativada, o Windows 11 bloqueou o antigo arquivo BrUsbSib.sys da Brother na instalação, mas o dono de uma MFC-7360N conseguiu imprimir depois de adicionar a impressora manualmente no Painel de Controle, embora o Windows continue mostrando um erro de driver.`,
    tr: `Bellek bütünlüğü açıkken Windows 11, kurulum sırasında Brother'ın eski BrUsbSib.sys dosyasını engelledi; yine de bir MFC-7360N sahibi yazıcıyı Denetim Masası'ndan elle ekleyince yazdırabildi. Windows sürücü hatası göstermeye devam ediyor.`,
  },
  steps: {
    en: [`Install the Windows 11 printer and scanner drivers from Brother's MFC-7360N support page.`, 'Leave Memory Integrity on; the message about BrUsbSib.sys can appear during setup.', 'If the printer is missing afterwards, add it by hand under Control Panel › Devices and Printers.'],
    de: ['Die Windows-11-Drucker- und Scannertreiber von Brothers MFC-7360N-Supportseite installieren.', 'Speicherintegrität eingeschaltet lassen; während der Einrichtung kann die Meldung zu BrUsbSib.sys erscheinen.', 'Fehlt der Drucker danach, ihn unter Systemsteuerung › Geräte und Drucker von Hand hinzufügen.'],
    fr: [`Installez les pilotes d'imprimante et de scanner Windows 11 depuis la page d'assistance MFC-7360N de Brother.`, `Laissez l'intégrité de la mémoire activée ; le message sur BrUsbSib.sys peut apparaître pendant l'installation.`, `Si l'imprimante manque ensuite, ajoutez-la à la main dans Panneau de configuration › Périphériques et imprimantes.`],
    es: ['Instala los controladores de impresora y escáner para Windows 11 de la página de soporte de la MFC-7360N de Brother.', 'Deja activada la integridad de memoria; durante la instalación puede aparecer el aviso sobre BrUsbSib.sys.', 'Si después falta la impresora, añádela a mano en Panel de control › Dispositivos e impresoras.'],
    it: ['Installa i driver di stampante e scanner per Windows 11 dalla pagina di supporto Brother della MFC-7360N.', `Lascia attiva l'integrità della memoria; durante l'installazione può comparire l'avviso su BrUsbSib.sys.`, 'Se poi la stampante manca, aggiungila a mano in Pannello di controllo › Dispositivi e stampanti.'],
    ja: ['Brother の MFC-7360N サポートページから Windows 11 用のプリンタードライバーとスキャナードライバーをインストールします。', 'メモリ整合性は有効のままにします。途中で BrUsbSib.sys に関するメッセージが出ることがあります。', 'プリンターが表示されない場合は、「コントロールパネル › デバイスとプリンター」から手動で追加します。'],
    nl: ['Installeer de Windows 11-printer- en scannerdrivers van Brothers MFC-7360N-supportpagina.', 'Laat geheugenintegriteit aan; tijdens de installatie kan de melding over BrUsbSib.sys verschijnen.', 'Ontbreekt de printer daarna, voeg hem dan handmatig toe via Configuratiescherm › Apparaten en printers.'],
    pt: ['Instale os drivers de impressora e scanner para Windows 11 da página de suporte da MFC-7360N da Brother.', 'Deixe a integridade da memória ativada; o aviso sobre BrUsbSib.sys pode aparecer durante a instalação.', 'Se a impressora não aparecer depois, adicione-a manualmente em Painel de Controle › Dispositivos e Impressoras.'],
    tr: [`Brother'ın MFC-7360N destek sayfasından Windows 11 yazıcı ve tarayıcı sürücülerini kur.`, 'Bellek bütünlüğünü açık bırak; kurulum sırasında BrUsbSib.sys uyarısı çıkabilir.', 'Yazıcı sonrasında görünmüyorsa Denetim Masası › Aygıtlar ve Yazıcılar üzerinden elle ekle.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/4333883/i-have-the-same-issue-as-described-in-installation' },
  reported: '2023-01',
};

// ---------------------------------------------------------------- macOS printers

const scx4623Mac: Report = {
  system: 'macos', status: 'workaround',
  summary: {
    en: `An SCX-4623FN owner prints and scans from an M1 Pro MacBook on macOS 12 using Samsung's universal driver and its "M288x Series" entry; others confirm printing, but one could not get the scanner to appear, and newer macOS versions are not covered.`,
    de: `Ein SCX-4623FN-Besitzer druckt und scannt mit einem M1-Pro-MacBook unter macOS 12 über Samsungs Universaltreiber und dessen Eintrag „M288x Series“; andere bestätigen das Drucken, bei einem erschien der Scanner jedoch nicht, und neuere macOS-Versionen werden nicht behandelt.`,
    fr: `Un propriétaire de SCX-4623FN imprime et numérise depuis un MacBook M1 Pro sous macOS 12 avec le pilote universel Samsung et son entrée « M288x Series » ; d'autres confirment l'impression, mais chez l'un le scanner n'apparaît pas, et les versions plus récentes de macOS ne sont pas évoquées.`,
    es: `El dueño de una SCX-4623FN imprime y escanea desde un MacBook M1 Pro con macOS 12 usando el controlador universal de Samsung y su entrada «M288x Series»; otros confirman la impresión, pero a uno no le aparecía el escáner, y no se mencionan versiones más nuevas de macOS.`,
    it: `Il proprietario di una SCX-4623FN stampa e scansiona da un MacBook M1 Pro con macOS 12 usando il driver universale Samsung e la sua voce "M288x Series"; altri confermano la stampa, ma a uno lo scanner non compariva, e le versioni più recenti di macOS non sono trattate.`,
    ja: `SCX-4623FN の所有者は、Samsung のユニバーサルドライバーで「M288x Series」を選び、macOS 12 の M1 Pro 搭載 MacBook から印刷とスキャンをしています。ほかのユーザーも印刷できたと報告していますが、スキャナーが表示されない例もあり、新しい macOS についての記載はありません。`,
    nl: `Een SCX-4623FN-eigenaar print en scant vanaf een M1 Pro-MacBook met macOS 12 via Samsungs universele driver en de vermelding "M288x Series"; anderen bevestigen het printen, maar bij één verscheen de scanner niet, en nieuwere macOS-versies komen niet aan bod.`,
    pt: `O dono de uma SCX-4623FN imprime e digitaliza em um MacBook M1 Pro com macOS 12 usando o driver universal da Samsung e a opção "M288x Series"; outros confirmam a impressão, mas para um deles o scanner não aparecia, e versões mais novas do macOS não são abordadas.`,
    tr: `Bir SCX-4623FN sahibi, Samsung'un evrensel sürücüsü ve içindeki "M288x Series" seçeneğiyle macOS 12 yüklü M1 Pro MacBook'tan yazdırıp tarıyor; başkaları yazdırmayı doğruluyor ama birinde tarayıcı görünmemiş. Daha yeni macOS sürümlerinden söz edilmiyor.`,
  },
  steps: {
    en: [`Install Samsung's universal print and scan driver for Mac (Samsung printer support is now handled by HP).`, 'In the printer settings add the printer, choose "Select Software" and pick "Samsung M288x Series".', `Turn Toner Save off in the printer's web page, as the original poster did.`],
    de: ['Samsungs universellen Druck- und Scantreiber für Mac installieren (den Samsung-Druckersupport betreut heute HP).', 'In den Druckereinstellungen den Drucker hinzufügen, „Software auswählen“ und dann „Samsung M288x Series“ wählen.', 'Den Tonersparmodus auf der Webseite des Druckers ausschalten, wie es der ursprüngliche Verfasser tat.'],
    fr: [`Installez le pilote universel d'impression et de numérisation Samsung pour Mac (l'assistance des imprimantes Samsung est désormais assurée par HP).`, `Dans les réglages d'imprimante, ajoutez l'imprimante, choisissez la sélection du logiciel puis « Samsung M288x Series ».`, `Désactivez l'économie de toner sur la page web de l'imprimante, comme l'a fait l'auteur du message.`],
    es: ['Instala el controlador universal de impresión y escaneo de Samsung para Mac (el soporte de impresoras Samsung lo lleva ahora HP).', 'En los ajustes de impresoras, añade la impresora, elige seleccionar software y marca «Samsung M288x Series».', 'Desactiva el ahorro de tóner en la página web de la impresora, como hizo el autor del mensaje.'],
    it: [`Installa il driver universale Samsung di stampa e scansione per Mac (l'assistenza delle stampanti Samsung è ora gestita da HP).`, 'Nelle impostazioni delle stampanti aggiungi la stampante, scegli la selezione del software e poi "Samsung M288x Series".', `Disattiva il risparmio toner nella pagina web della stampante, come ha fatto l'autore del messaggio.`],
    ja: ['Samsung の Mac 用ユニバーサル印刷・スキャンドライバーをインストールします（Samsung プリンターのサポートは現在 HP が担当しています）。', 'プリンター設定でプリンターを追加し、ソフトウェアの選択から「Samsung M288x Series」を選びます。', '投稿者と同じように、プリンターの Web ページでトナー節約をオフにします。'],
    nl: ['Installeer Samsungs universele print- en scandriver voor Mac (HP verzorgt nu de ondersteuning van Samsung-printers).', 'Voeg de printer toe in de printerinstellingen, kies voor software selecteren en neem "Samsung M288x Series".', 'Zet tonerbesparing uit op de webpagina van de printer, zoals de oorspronkelijke poster deed.'],
    pt: ['Instale o driver universal de impressão e digitalização da Samsung para Mac (o suporte das impressoras Samsung agora é da HP).', 'Nos ajustes de impressoras, adicione a impressora, escolha selecionar software e marque "Samsung M288x Series".', 'Desative a economia de toner na página web da impressora, como fez o autor da mensagem.'],
    tr: [`Samsung'un Mac için evrensel yazdırma ve tarama sürücüsünü kur (Samsung yazıcı desteğini artık HP veriyor).`, 'Yazıcı ayarlarında yazıcıyı ekle, yazılım seçme seçeneğinden "Samsung M288x Series" girdisini seç.', 'Konuyu açan kullanıcının yaptığı gibi yazıcının web sayfasında toner tasarrufunu kapat.'],
  },
  source: { label: 'MacRumors Forums', url: 'https://forums.macrumors.com/threads/how-to-use-the-samsung-scx-4623-printer-scanner-or-other-older-ones-on-m1-macs-solved.2333396/' },
};

const m1212nfMac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: `On macOS Tahoe 26 an M1212nf owner could print over AirPrint straight away, but no scanner was detected over USB or Wi-Fi, HP Easy Scan crashed and a firmware update made no difference.`,
    de: `Unter macOS Tahoe 26 konnte ein M1212nf-Besitzer sofort über AirPrint drucken, doch weder per USB noch per WLAN wurde ein Scanner erkannt; HP Easy Scan stürzte ab, und ein Firmware-Update änderte nichts.`,
    fr: `Sous macOS Tahoe 26, un propriétaire de M1212nf a pu imprimer aussitôt via AirPrint, mais aucun scanner n'était détecté en USB ni en Wi-Fi, HP Easy Scan plantait et une mise à jour du micrologiciel n'a rien changé.`,
    es: `En macOS Tahoe 26, el dueño de una M1212nf pudo imprimir enseguida por AirPrint, pero no se detectaba el escáner ni por USB ni por Wi-Fi, HP Easy Scan se cerraba y actualizar el firmware no cambió nada.`,
    it: `Su macOS Tahoe 26 il proprietario di una M1212nf ha potuto stampare subito con AirPrint, ma lo scanner non veniva rilevato né via USB né via Wi-Fi, HP Easy Scan si bloccava e l'aggiornamento del firmware non è servito.`,
    ja: `macOS Tahoe 26 で M1212nf の所有者は AirPrint ですぐに印刷できましたが、USB でも Wi-Fi でもスキャナーは検出されませんでした。HP Easy Scan はクラッシュし、ファームウェアを更新しても変わらなかったとのことです。`,
    nl: `Op macOS Tahoe 26 kon een M1212nf-eigenaar meteen printen via AirPrint, maar via USB noch wifi werd een scanner gevonden, HP Easy Scan crashte en een firmware-update maakte geen verschil.`,
    pt: `No macOS Tahoe 26, o dono de uma M1212nf conseguiu imprimir de imediato por AirPrint, mas nenhum scanner era detectado por USB ou Wi-Fi, o HP Easy Scan travava e atualizar o firmware não mudou nada.`,
    tr: `macOS Tahoe 26'da bir M1212nf sahibi AirPrint ile hemen yazdırabildi; ancak USB'de de Wi-Fi'de de tarayıcı algılanmadı, HP Easy Scan çöktü ve yazılım güncellemesi bir şey değiştirmedi.`,
  },
  source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Scanning-Faxing-Copying/Scanning-with-an-HP-LaserJet-Pro-M1212nf-on-macOS-Tahoe-26/td-p/9633292' },
  reported: '2026-04',
};

// ---------------------------------------------------------------- Audio interfaces

const us1x2W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `The compact US-1x2 is marked OK in TASCAM's check of Windows 11 version 25H2, with no model-specific caveat.`,
    de: `Das kompakte US-1x2 ist in TASCAMs Prüfung von Windows 11 Version 25H2 mit „OK“ vermerkt, ohne modellspezifische Einschränkung.`,
    fr: `La compacte US-1x2 est notée « OK » dans les vérifications de TASCAM pour Windows 11 version 25H2, sans réserve propre au modèle.`,
    es: `La compacta US-1x2 figura como «OK» en la comprobación de TASCAM para Windows 11 versión 25H2, sin advertencias propias del modelo.`,
    it: `La compatta US-1x2 risulta "OK" nella verifica di TASCAM per Windows 11 versione 25H2, senza avvertenze specifiche per il modello.`,
    ja: `小型の US-1x2 は、TASCAM による Windows 11 バージョン 25H2 の動作確認で「OK」とされており、機種固有の注意書きもありません。`,
    nl: `De compacte US-1x2 staat op "OK" in TASCAMs controle van Windows 11 versie 25H2, zonder kanttekening voor dit model.`,
    pt: `A compacta US-1x2 aparece como "OK" na verificação da TASCAM para o Windows 11 versão 25H2, sem ressalvas específicas do modelo.`,
    tr: `Küçük boyutlu US-1x2, TASCAM'ın Windows 11 25H2 kontrolünde modele özel bir uyarı olmadan "OK" olarak işaretli.`,
  },
  source: { label: 'TASCAM: Windows 11 25H2 compatibility', url: 'https://tascam.jp/int/magazines/detail/2522' },
  reported: '2025-12',
};

const us1x2Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: `TASCAM has checked the US-1x2 on macOS 26 Tahoe and rates it OK on Intel and Apple silicon Macs alike.`,
    de: `TASCAM hat das US-1x2 unter macOS 26 Tahoe geprüft und stuft es auf Intel-Macs wie auf Macs mit Apple Silicon mit „OK“ ein.`,
    fr: `TASCAM a vérifié l'US-1x2 sous macOS 26 Tahoe et la note « OK » aussi bien sur Mac Intel que sur Apple silicon.`,
    es: `TASCAM ha comprobado la US-1x2 en macOS 26 Tahoe y la califica de «OK» tanto en Mac Intel como con Apple silicon.`,
    it: `TASCAM ha verificato la US-1x2 su macOS 26 Tahoe e la valuta "OK" sia sui Mac Intel sia su quelli con Apple silicon.`,
    ja: `TASCAM は US-1x2 を macOS 26 Tahoe で確認し、Intel Mac・Apple シリコン Mac のどちらでも「OK」としています。`,
    nl: `TASCAM heeft de US-1x2 op macOS 26 Tahoe gecontroleerd en geeft hem "OK" op zowel Intel-Macs als Macs met Apple silicon.`,
    pt: `A TASCAM verificou a US-1x2 no macOS 26 Tahoe e a classifica como "OK" tanto em Macs Intel quanto com Apple silicon.`,
    tr: `TASCAM, US-1x2'yi macOS 26 Tahoe'da kontrol etmiş ve hem Intel hem Apple silicon Mac'lerde "OK" olarak değerlendiriyor.`,
  },
  source: { label: 'TASCAM: macOS Tahoe compatibility', url: 'https://tascam.jp/int/magazines/detail/2479' },
  reported: '2025-11',
};

const uac2W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `Zoom includes the USB 3.0 interface UAC-2 in its list of products compatible with Windows 11; the list is from March 2022 and says nothing about later Windows 11 releases.`,
    de: `Zoom führt das USB-3.0-Interface UAC-2 in seiner Liste der mit Windows 11 kompatiblen Produkte; die Liste stammt vom März 2022 und sagt nichts über spätere Windows-11-Versionen.`,
    fr: `Zoom inclut l'interface USB 3.0 UAC-2 dans sa liste de produits compatibles avec Windows 11 ; cette liste date de mars 2022 et ne dit rien des versions ultérieures de Windows 11.`,
    es: `Zoom incluye la interfaz USB 3.0 UAC-2 en su lista de productos compatibles con Windows 11; la lista es de marzo de 2022 y no dice nada de versiones posteriores de Windows 11.`,
    it: `Zoom inserisce l'interfaccia USB 3.0 UAC-2 nell'elenco dei prodotti compatibili con Windows 11; l'elenco è di marzo 2022 e non dice nulla sulle versioni successive di Windows 11.`,
    ja: `Zoom は USB 3.0 対応の UAC-2 を Windows 11 対応製品の一覧に載せています。一覧は 2022 年 3 月時点のもので、その後の Windows 11 のバージョンには触れていません。`,
    nl: `Zoom noemt de USB 3.0-interface UAC-2 in zijn lijst met producten die compatibel zijn met Windows 11; de lijst is van maart 2022 en zegt niets over latere Windows 11-versies.`,
    pt: `A Zoom inclui a interface USB 3.0 UAC-2 na lista de produtos compatíveis com o Windows 11; a lista é de março de 2022 e não fala de versões posteriores do Windows 11.`,
    tr: `Zoom, USB 3.0 ses kartı UAC-2'yi Windows 11 ile uyumlu ürünler listesinde gösteriyor; liste Mart 2022 tarihli ve sonraki Windows 11 sürümlerinden söz etmiyor.`,
  },
  source: { label: 'Zoom: Windows 11 compatibility', url: 'https://zoomcorp.com/en/us/news/Windows11' },
  reported: '2022-03',
};

const uac2Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: `Zoom lists the discontinued UAC-2 as compatible with macOS 26 Tahoe; on Intel Macs it only works with the CLASS COMPLIANT MODE switch set to ON, a condition Zoom does not mention for Apple silicon.`,
    de: `Zoom führt das eingestellte UAC-2 als kompatibel mit macOS 26 Tahoe; auf Intel-Macs läuft es nur, wenn der Schalter CLASS COMPLIANT MODE auf ON steht – für Apple Silicon nennt Zoom diese Bedingung nicht.`,
    fr: `Zoom indique que l'UAC-2, arrêtée, est compatible avec macOS 26 Tahoe ; sur Mac Intel, elle ne fonctionne qu'avec le commutateur CLASS COMPLIANT MODE sur ON, condition que Zoom ne mentionne pas pour Apple silicon.`,
    es: `Zoom indica que la UAC-2, ya descatalogada, es compatible con macOS 26 Tahoe; en Mac Intel solo funciona con el interruptor CLASS COMPLIANT MODE en ON, condición que Zoom no menciona para Apple silicon.`,
    it: `Zoom indica la UAC-2, fuori produzione, come compatibile con macOS 26 Tahoe; sui Mac Intel funziona solo con l'interruttore CLASS COMPLIANT MODE su ON, condizione che Zoom non cita per Apple silicon.`,
    ja: `Zoom は生産終了した UAC-2 を macOS 26 Tahoe 対応としています。Intel Mac では CLASS COMPLIANT MODE スイッチを ON にした場合のみ使えますが、Apple シリコンについてはこの条件は書かれていません。`,
    nl: `Zoom noemt de uit productie genomen UAC-2 compatibel met macOS 26 Tahoe; op Intel-Macs werkt hij alleen met de schakelaar CLASS COMPLIANT MODE op ON, een voorwaarde die Zoom voor Apple silicon niet noemt.`,
    pt: `A Zoom indica a UAC-2, fora de linha, como compatível com o macOS 26 Tahoe; em Macs Intel ela só funciona com a chave CLASS COMPLIANT MODE em ON, condição que a Zoom não cita para Apple silicon.`,
    tr: `Zoom, üretimi biten UAC-2'yi macOS 26 Tahoe ile uyumlu gösteriyor; Intel Mac'lerde yalnızca CLASS COMPLIANT MODE anahtarı ON konumundayken çalışıyor, Apple silicon için böyle bir koşul belirtilmiyor.`,
  },
  source: { label: 'Zoom: macOS Tahoe compatibility', url: 'https://zoomcorp.com/en/gb/news/macos_tahoe/' },
  reported: '2026-01',
};

const clarettUsbMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: `Focusrite marks the Clarett USB range as compatible with macOS 27 Golden Gate as well as 26 Tahoe and 15 Sequoia; this applies to the USB models, not the older Thunderbolt Claretts.`,
    de: `Focusrite stuft die Clarett-USB-Reihe als kompatibel mit macOS 27 Golden Gate sowie 26 Tahoe und 15 Sequoia ein; das gilt für die USB-Modelle, nicht für die älteren Thunderbolt-Claretts.`,
    fr: `Focusrite indique la gamme Clarett USB comme compatible avec macOS 27 Golden Gate ainsi qu'avec 26 Tahoe et 15 Sequoia ; cela vaut pour les modèles USB, pas pour les anciennes Clarett Thunderbolt.`,
    es: `Focusrite marca la gama Clarett USB como compatible con macOS 27 Golden Gate, además de 26 Tahoe y 15 Sequoia; se refiere a los modelos USB, no a las antiguas Clarett Thunderbolt.`,
    it: `Focusrite indica la gamma Clarett USB come compatibile con macOS 27 Golden Gate, oltre che con 26 Tahoe e 15 Sequoia; vale per i modelli USB, non per le vecchie Clarett Thunderbolt.`,
    ja: `Focusrite は Clarett USB シリーズを macOS 27 Golden Gate、26 Tahoe、15 Sequoia に対応としています。これは USB モデルの情報で、以前の Thunderbolt 版 Clarett には当てはまりません。`,
    nl: `Focusrite noemt de Clarett USB-reeks compatibel met macOS 27 Golden Gate en ook met 26 Tahoe en 15 Sequoia; dit geldt voor de USB-modellen, niet voor de oudere Thunderbolt-Claretts.`,
    pt: `A Focusrite indica a linha Clarett USB como compatível com o macOS 27 Golden Gate, além do 26 Tahoe e do 15 Sequoia; isso vale para os modelos USB, não para as antigas Clarett Thunderbolt.`,
    tr: `Focusrite, Clarett USB serisini macOS 27 Golden Gate'in yanı sıra 26 Tahoe ve 15 Sequoia ile uyumlu gösteriyor; bu, eski Thunderbolt Clarett'ler için değil USB modelleri için geçerli.`,
  },
  source: { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754-Focusrite-Compatibility-on-macOS' },
  reported: '2026-11',
};

// ---------------------------------------------------------------- Webcam

const c310W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `A C310 owner says the webcam has always worked on Windows 11 straight out of the box, with no driver installed by hand and a clean picture in the Windows Camera app.`,
    de: `Ein C310-Besitzer berichtet, dass die Webcam unter Windows 11 von Anfang an ohne manuell installierten Treiber läuft und in der Windows-Kamera-App ein sauberes Bild liefert.`,
    fr: `Un propriétaire de C310 indique que la webcam a toujours fonctionné d'emblée sous Windows 11, sans pilote installé à la main et avec une image nette dans l'app Caméra de Windows.`,
    es: `Un propietario de la C310 cuenta que la webcam siempre ha funcionado en Windows 11 nada más conectarla, sin instalar controladores a mano y con imagen limpia en la app Cámara de Windows.`,
    it: `Un proprietario della C310 riferisce che la webcam ha sempre funzionato subito su Windows 11, senza driver installati a mano e con un'immagine pulita nell'app Fotocamera di Windows.`,
    ja: `C310 の所有者によると、このウェブカメラは Windows 11 でドライバーを手動で入れなくても最初から問題なく動作し、Windows のカメラアプリでもきれいに映るとのことです。`,
    nl: `Een C310-eigenaar meldt dat de webcam op Windows 11 altijd meteen heeft gewerkt, zonder handmatig geïnstalleerde driver en met een schoon beeld in de Camera-app van Windows.`,
    pt: `Um dono da C310 conta que a webcam sempre funcionou de imediato no Windows 11, sem instalar driver manualmente e com imagem limpa no app Câmera do Windows.`,
    tr: `Bir C310 sahibi, web kamerasının Windows 11'de elle sürücü kurmadan ilk andan beri çalıştığını ve Windows Kamera uygulamasında temiz görüntü verdiğini söylüyor.`,
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/4173778/logitech-webcams-and-windows-11' },
  reported: '2023-03',
};

// ---------------------------------------------------------------- Run

export const run20261216a: Device[] = [
  { slug: 'canon-pixma-mg7120', type: 'printers', brand: 'Canon', model: 'PIXMA MG7120', kind: INKJET_AIO, reports: [mg7120W11] },
  { slug: 'canon-pixma-ip4820', type: 'printers', brand: 'Canon', model: 'PIXMA iP4820', kind: PHOTO_PRINTER, reports: [ip4820W11] },
  { slug: 'canon-pixma-mx340', type: 'printers', brand: 'Canon', model: 'PIXMA MX340', kind: INKJET_AIO, reports: [mx340W11] },
  canonPixma('canon-pixma-mp237', 'PIXMA MP237', canonMacCups('PIXMA MP237')),
  canonPixma('canon-pixma-mg5670', 'PIXMA MG5670', canonMacUnsupported('PIXMA MG5670')),
  { slug: 'epson-stylus-photo-1500w', type: 'printers', brand: 'Epson', model: 'Stylus Photo 1500W', kind: PHOTO_PRINTER, reports: [photo1500wW11] },
  { slug: 'epson-perfection-v550-photo', type: 'scanners', brand: 'Epson', model: 'Perfection V550 Photo', kind: FLATBED, reports: [v550W11] },
  { slug: 'brother-mfc-9970cdw', type: 'printers', brand: 'Brother', model: 'MFC-9970CDW', kind: LASER_AIO, reports: [mfc9970W11] },
  { slug: 'samsung-scx-4623f', type: 'printers', brand: 'Samsung', model: 'SCX-4623F', kind: LASER_AIO, reports: [scx4623Mac] },
  { slug: 'tascam-us-1x2', type: 'audio', brand: 'TASCAM', model: 'US-1x2', kind: AUDIO_KIND, reports: [us1x2W11, us1x2Mac] },
  { slug: 'zoom-uac-2', type: 'audio', brand: 'Zoom', model: 'UAC-2', kind: AUDIO_KIND, reports: [uac2W11, uac2Mac] },
  { slug: 'focusrite-clarett-usb', type: 'audio', brand: 'Focusrite', model: 'Clarett USB', kind: AUDIO_KIND, reports: [focusriteW11('Clarett USB'), clarettUsbMac] },
  { slug: 'logitech-c310', type: 'webcams', brand: 'Logitech', model: 'C310', kind: WEBCAM_KIND, reports: [c310W11] },
];

export const run20261216aExtra: Record<string, Report[]> = {
  'hp-laserjet-pro-m1212nf-mfp': [m1212nfMac],
  'brother-mfc-7360n': [mfc7360nW11],
  'brother-mfc-l2710dw': [mfcL2710W11],
};
