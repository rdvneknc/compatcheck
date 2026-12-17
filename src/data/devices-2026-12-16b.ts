// Run 2026-12-16b: Canon PIXMA MX410, Epson XP-243, HP OfficeJet Pro 8600 Plus / Photosmart 7760, Brother HL-2280DW / MFC-J430W,
// Roland OCTA-CAPTURE / DUO-CAPTURE mk2, BOSS GT-1, Logitech C525, LifeCam HD-5000; extra reports for HP ScanJet 5590 and Brother HL-22xx / HL-L23xx.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND } from './devices-2026-12-13b';

export const INKJET_AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
export const LASER_AIO: Localized<string> = { en: 'Laser all-in-one', de: 'Laser-Multifunktionsgerät', fr: 'Multifonction laser', es: 'Multifunción láser', it: 'Multifunzione laser', ja: 'レーザー複合機', nl: 'Laser-all-in-one', pt: 'Multifuncional a laser', tr: 'Lazer çok fonksiyonlu' };
const PHOTO_PRINTER: Localized<string> = { en: 'Photo inkjet printer', de: 'Foto-Tintenstrahldrucker', fr: "Imprimante photo à jet d'encre", es: 'Impresora fotográfica de inyección de tinta', it: "Stampante fotografica a getto d'inchiostro", ja: 'インクジェットフォトプリンター', nl: 'Foto-inkjetprinter', pt: 'Impressora fotográfica jato de tinta', tr: 'Mürekkep püskürtmeli fotoğraf yazıcısı' };
export const USB_PEDAL: Localized<string> = { en: 'Guitar multi-effects with USB audio', de: 'Gitarren-Multieffektgerät mit USB-Audio', fr: 'Multi-effets guitare avec audio USB', es: 'Multiefectos de guitarra con audio USB', it: 'Multieffetto per chitarra con audio USB', ja: 'USB オーディオ対応ギター用マルチエフェクター', nl: 'Gitaar-multi-effect met USB-audio', pt: 'Multiefeitos de guitarra com áudio USB', tr: 'USB ses destekli gitar multi-efekt pedalı' };

// ---------------------------------------------------------------- Printers and scanners, Windows 11

const mx410W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `Canon does not officially support the MX410 on Windows 11, but several owners print with the Windows 10 driver; one set it up over the network in February 2026, with the printer only being found on the second try.`,
    de: `Canon unterstützt den MX410 unter Windows 11 offiziell nicht, mehrere Besitzer drucken aber mit dem Windows-10-Treiber; einer richtete ihn im Februar 2026 über das Netzwerk ein, wobei der Drucker erst im zweiten Anlauf gefunden wurde.`,
    fr: `Canon ne prend pas officiellement en charge la MX410 sous Windows 11, mais plusieurs propriétaires impriment avec le pilote Windows 10 ; l'un d'eux l'a installée via le réseau en février 2026, l'imprimante n'étant détectée qu'au second essai.`,
    es: `Canon no ofrece soporte oficial para la MX410 en Windows 11, pero varios propietarios imprimen con el controlador de Windows 10; uno la instaló por red en febrero de 2026 y la impresora no apareció hasta el segundo intento.`,
    it: `Canon non supporta ufficialmente la MX410 su Windows 11, ma diversi proprietari stampano con il driver per Windows 10; uno l'ha configurata in rete a febbraio 2026, con la stampante rilevata solo al secondo tentativo.`,
    ja: `Canon は MX410 の Windows 11 対応を公式にはうたっていませんが、Windows 10 用ドライバーで印刷できたという所有者が複数います。2026 年 2 月にネットワーク経由で設定した人の場合、プリンターは 2 回目の検索で見つかりました。`,
    nl: `Canon ondersteunt de MX410 officieel niet op Windows 11, maar meerdere eigenaren printen met het Windows 10-stuurprogramma; één van hen stelde hem in februari 2026 via het netwerk in, waarbij de printer pas bij de tweede poging werd gevonden.`,
    pt: `A Canon não oferece suporte oficial à MX410 no Windows 11, mas vários donos imprimem com o driver do Windows 10; um deles a configurou pela rede em fevereiro de 2026, e a impressora só foi encontrada na segunda tentativa.`,
    tr: `Canon, MX410'u Windows 11'de resmi olarak desteklemiyor; yine de birkaç kullanıcı Windows 10 sürücüsüyle yazdırıyor. Biri Şubat 2026'da ağ üzerinden kurdu, yazıcı ancak ikinci denemede bulundu.`,
  },
  steps: {
    en: [`Download "MX410 series MP Driver Ver. 1.02" from Canon's support page.`, 'Run it, choose the LAN connection and search again if the printer is not found the first time.', 'On USB, use a USB 2.0 port instead of a USB 3.0 one; that is what solved it for another owner.'],
    de: ['„MX410 series MP Driver Ver. 1.02“ von Canons Supportseite herunterladen.', 'Ausführen, die LAN-Verbindung wählen und erneut suchen, falls der Drucker nicht gleich gefunden wird.', 'Bei USB einen USB-2.0- statt eines USB-3.0-Anschlusses verwenden; das half einem anderen Besitzer.'],
    fr: [`Téléchargez « MX410 series MP Driver Ver. 1.02 » sur la page d'assistance de Canon.`, `Lancez-le, choisissez la connexion LAN et relancez la recherche si l'imprimante n'est pas trouvée du premier coup.`, `En USB, utilisez un port USB 2.0 plutôt que 3.0 : c'est ce qui a réglé le problème d'un autre propriétaire.`],
    es: ['Descarga «MX410 series MP Driver Ver. 1.02» de la página de soporte de Canon.', 'Ejecútalo, elige la conexión LAN y repite la búsqueda si no encuentra la impresora a la primera.', 'Por USB, usa un puerto USB 2.0 en lugar de uno 3.0; eso fue lo que se lo resolvió a otro propietario.'],
    it: ['Scarica "MX410 series MP Driver Ver. 1.02" dalla pagina di supporto Canon.', 'Avvialo, scegli la connessione LAN e ripeti la ricerca se la stampante non viene trovata subito.', 'Via USB, usa una porta USB 2.0 invece di una 3.0: è ciò che ha risolto per un altro proprietario.'],
    ja: ['Canon のサポートページから「MX410 series MP Driver Ver. 1.02」をダウンロードします。', '実行して LAN 接続を選び、最初に見つからない場合はもう一度検索します。', 'USB 接続の場合は USB 3.0 ではなく USB 2.0 ポートを使います。別の所有者はこれで解決しました。'],
    nl: [`Download "MX410 series MP Driver Ver. 1.02" van Canons supportpagina.`, 'Voer het uit, kies de LAN-verbinding en zoek opnieuw als de printer niet meteen wordt gevonden.', 'Gebruik bij USB een USB 2.0-poort in plaats van USB 3.0; dat was voor een andere eigenaar de oplossing.'],
    pt: ['Baixe "MX410 series MP Driver Ver. 1.02" na página de suporte da Canon.', 'Execute-o, escolha a conexão LAN e repita a busca se a impressora não aparecer de primeira.', 'Via USB, use uma porta USB 2.0 em vez de 3.0; foi o que resolveu para outro dono.'],
    tr: [`Canon'un destek sayfasından "MX410 series MP Driver Ver. 1.02" paketini indir.`, 'Çalıştır, LAN bağlantısını seç ve yazıcı ilk seferde bulunmazsa aramayı tekrarla.', `USB kullanıyorsan USB 3.0 yerine USB 2.0 portuna tak; başka bir kullanıcının sorunu böyle çözüldü.`],
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/Driver-Issue-Windows-11-Support-for-PIXMA-MX410/td-p/360780' },
  reported: '2026-02',
};

const xp243W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `After a move to Windows 11 one XP-243 owner lost print options such as reverse order; installing the drivers directly from Epson's XP-245 support page brought them all back.`,
    de: `Nach dem Umstieg auf Windows 11 fehlten einem XP-243-Besitzer Druckoptionen wie die umgekehrte Reihenfolge; mit den Treibern direkt von Epsons XP-245-Supportseite waren alle wieder da.`,
    fr: `Après le passage à Windows 11, un propriétaire de XP-243 avait perdu des options comme l'impression en ordre inverse ; l'installation des pilotes depuis la page d'assistance XP-245 d'Epson les a toutes rétablies.`,
    es: `Al pasar a Windows 11, un propietario de la XP-243 perdió opciones como imprimir en orden inverso; las recuperó todas instalando los controladores directamente desde la página de soporte de la XP-245 de Epson.`,
    it: `Passando a Windows 11, un proprietario della XP-243 aveva perso opzioni come la stampa in ordine inverso; installando i driver direttamente dalla pagina di supporto Epson della XP-245 sono tornate tutte.`,
    ja: `Windows 11 への移行後、XP-243 の所有者の環境で逆順印刷などの設定が消えましたが、Epson の XP-245 サポートページから直接ドライバーを入れ直すと、すべて元に戻ったとのことです。`,
    nl: `Na de overstap naar Windows 11 was een XP-243-eigenaar afdrukopties zoals omgekeerde volgorde kwijt; met de drivers rechtstreeks van Epsons XP-245-supportpagina kwamen ze allemaal terug.`,
    pt: `Ao migrar para o Windows 11, um dono da XP-243 perdeu opções como imprimir em ordem inversa; ao instalar os drivers direto da página de suporte da XP-245 da Epson, todas voltaram.`,
    tr: `Windows 11'e geçince bir XP-243 kullanıcısı ters sırada yazdırma gibi seçenekleri kaybetti; sürücüleri doğrudan Epson'un XP-245 destek sayfasından kurunca hepsi geri geldi.`,
  },
  steps: {
    en: [`Open Epson's support site for your country and look up the XP-243; if it is not listed, use the XP-245 page.`, 'Download the printer and scanner drivers individually from the drivers section.', 'If no Windows 11 version is offered, take the Windows 10 64-bit one.'],
    de: ['Epsons Supportseite für dein Land öffnen und den XP-243 suchen; falls er fehlt, die XP-245-Seite verwenden.', 'Drucker- und Scannertreiber einzeln aus dem Treiberbereich herunterladen.', 'Gibt es keine Windows-11-Version, die 64-Bit-Version für Windows 10 nehmen.'],
    fr: [`Ouvrez le site d'assistance Epson de votre pays et cherchez la XP-243 ; si elle n'y figure pas, utilisez la page XP-245.`, `Téléchargez séparément les pilotes d'imprimante et de scanner dans la section des pilotes.`, `S'il n'y a pas de version Windows 11, prenez celle pour Windows 10 64 bits.`],
    es: ['Abre la web de soporte de Epson de tu país y busca la XP-243; si no aparece, usa la página de la XP-245.', 'Descarga por separado los controladores de impresora y de escáner en la sección de controladores.', 'Si no hay versión para Windows 11, elige la de Windows 10 de 64 bits.'],
    it: ['Apri il sito di supporto Epson del tuo paese e cerca la XP-243; se non c\'è, usa la pagina della XP-245.', 'Scarica separatamente i driver di stampante e scanner dalla sezione driver.', 'Se non c\'è una versione per Windows 11, prendi quella per Windows 10 a 64 bit.'],
    ja: ['お住まいの国の Epson サポートサイトで XP-243 を探します。見つからない場合は XP-245 のページを使います。', 'ドライバーの項目から、プリンタードライバーとスキャナードライバーを個別にダウンロードします。', 'Windows 11 用がない場合は、Windows 10（64 ビット）用を選びます。'],
    nl: ['Open de Epson-supportsite van je land en zoek de XP-243; staat die er niet bij, gebruik dan de XP-245-pagina.', 'Download de printer- en scannerdriver afzonderlijk uit het onderdeel met drivers.', 'Is er geen versie voor Windows 11, neem dan die voor Windows 10 64-bits.'],
    pt: ['Abra o site de suporte da Epson do seu país e procure a XP-243; se não aparecer, use a página da XP-245.', 'Baixe separadamente os drivers de impressora e de scanner na seção de drivers.', 'Se não houver versão para Windows 11, use a do Windows 10 de 64 bits.'],
    tr: [`Epson'un ülkendeki destek sitesinde XP-243'ü ara; listede yoksa XP-245 sayfasını kullan.`, 'Sürücüler bölümünden yazıcı ve tarayıcı sürücülerini ayrı ayrı indir.', 'Windows 11 sürümü yoksa Windows 10 64 bit olanı al.'],
  },
  source: { label: 'ElevenForum', url: 'https://www.elevenforum.com/t/printer-question.30376/' },
  reported: '2024-11',
};

const oj8600W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `One owner's 8600 Plus printed garbage characters on Windows 11 until working drivers were installed; the accepted answer in the thread points to HP's own basic driver package for the OfficeJet 8600.`,
    de: `Bei einem Besitzer druckte der 8600 Plus unter Windows 11 nur Zeichensalat, bis funktionierende Treiber installiert waren; die akzeptierte Antwort im Thread verweist auf HPs eigenes Basis-Treiberpaket für den OfficeJet 8600.`,
    fr: `Chez un propriétaire, la 8600 Plus imprimait des caractères incohérents sous Windows 11 jusqu'à l'installation de pilotes fonctionnels ; la réponse acceptée du fil renvoie au pack de pilotes de base de HP pour l'OfficeJet 8600.`,
    es: `A un propietario la 8600 Plus le imprimía caracteres sin sentido en Windows 11 hasta que instaló controladores que funcionaban; la respuesta aceptada del hilo remite al paquete básico de controladores de HP para la OfficeJet 8600.`,
    it: `A un proprietario la 8600 Plus stampava caratteri senza senso su Windows 11 finché non ha installato driver funzionanti; la risposta accettata nella discussione rimanda al pacchetto driver di base di HP per la OfficeJet 8600.`,
    ja: `ある所有者の 8600 Plus は Windows 11 で文字化けした印刷になっていましたが、正しく動くドライバーを入れて解決しました。スレッドのベストアンサーは、HP が提供する OfficeJet 8600 用の基本ドライバーパッケージを案内しています。`,
    nl: `Bij een eigenaar drukte de 8600 Plus op Windows 11 alleen onzintekens af tot er werkende drivers waren geïnstalleerd; het geaccepteerde antwoord in het topic verwijst naar HP's eigen basisdriverpakket voor de OfficeJet 8600.`,
    pt: `A 8600 Plus de um dono imprimia caracteres sem sentido no Windows 11 até ele instalar drivers que funcionassem; a resposta aceita no tópico indica o pacote básico de drivers da própria HP para a OfficeJet 8600.`,
    tr: `Bir kullanıcının 8600 Plus'ı Windows 11'de çalışan sürücüler kurulana kadar anlamsız karakterler basıyordu; konudaki kabul edilen yanıt, HP'nin OfficeJet 8600 için kendi temel sürücü paketini gösteriyor.`,
  },
  source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/HP-Officejet-Pro-8600-Plus-Windows-11-drivers/td-p/8998838' },
  reported: '2024-02',
};

const ps7760W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: `After an upgrade to Windows 11 the Photosmart 7760 could no longer be connected; the accepted answer on HP's forum says the model is unsupported, has no workaround, and that Windows 11 lacks the built-in driver Windows 10 could use.`,
    de: `Nach dem Upgrade auf Windows 11 ließ sich der Photosmart 7760 nicht mehr verbinden; laut akzeptierter Antwort im HP-Forum wird das Modell nicht unterstützt, es gibt keine Behelfslösung, und der unter Windows 10 nutzbare integrierte Treiber fehlt in Windows 11.`,
    fr: `Après le passage à Windows 11, la Photosmart 7760 ne pouvait plus être connectée ; selon la réponse acceptée sur le forum HP, le modèle n'est pas pris en charge, il n'y a pas de contournement et le pilote intégré utilisable sous Windows 10 n'existe plus.`,
    es: `Tras actualizar a Windows 11, la Photosmart 7760 ya no se podía conectar; según la respuesta aceptada en el foro de HP, el modelo no es compatible, no hay solución alternativa y Windows 11 no incluye el controlador integrado que servía en Windows 10.`,
    it: `Dopo l'aggiornamento a Windows 11 la Photosmart 7760 non si collegava più; secondo la risposta accettata sul forum HP il modello non è supportato, non esistono soluzioni alternative e Windows 11 non ha il driver integrato che funzionava in Windows 10.`,
    ja: `Windows 11 へのアップグレード後、Photosmart 7760 は接続できなくなりました。HP フォーラムのベストアンサーによると、この機種は非対応で回避策もなく、Windows 10 で使えた内蔵ドライバーも Windows 11 にはないとのことです。`,
    nl: `Na de upgrade naar Windows 11 kon de Photosmart 7760 niet meer worden verbonden; volgens het geaccepteerde antwoord op het HP-forum wordt het model niet ondersteund, is er geen omweg en ontbreekt de ingebouwde driver die in Windows 10 nog werkte.`,
    pt: `Após a atualização para o Windows 11, a Photosmart 7760 não conectava mais; segundo a resposta aceita no fórum da HP, o modelo não é compatível, não há solução alternativa e o Windows 11 não traz o driver integrado que servia no Windows 10.`,
    tr: `Windows 11'e yükseltince Photosmart 7760 artık bağlanamadı; HP forumunda kabul edilen yanıta göre model desteklenmiyor, geçici bir çözüm yok ve Windows 10'da kullanılabilen yerleşik sürücü Windows 11'de bulunmuyor.`,
  },
  source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Can-not-connect-HP-Photosmart-7760-printer-to-a-windows-11/td-p/9590969' },
  reported: '2026-02',
};

const scanjet5590W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `HP has no Windows 11 driver for the ScanJet 5590 and a PC upgraded to Windows 11 did not see it at all, but a reply in the thread says the scanner worked again after the advice to install HP's older 5590 software.`,
    de: `HP bietet für den ScanJet 5590 keinen Windows-11-Treiber, und ein auf Windows 11 aktualisierter PC erkannte ihn gar nicht; laut einer Antwort im Thread lief der Scanner nach dem Rat, HPs ältere 5590-Software zu installieren, wieder.`,
    fr: `HP ne propose pas de pilote Windows 11 pour le ScanJet 5590 et un PC passé à Windows 11 ne le voyait plus du tout ; une réponse du fil indique toutefois qu'il refonctionne après le conseil d'installer l'ancien logiciel 5590 de HP.`,
    es: `HP no tiene controlador de Windows 11 para el ScanJet 5590 y un PC actualizado a Windows 11 ni lo detectaba, pero una respuesta del hilo dice que volvió a funcionar tras el consejo de instalar el software antiguo de HP para el 5590.`,
    it: `HP non offre un driver Windows 11 per lo ScanJet 5590 e un PC aggiornato a Windows 11 non lo vedeva affatto; una risposta nella discussione dice però che ha ripreso a funzionare dopo il consiglio di installare il vecchio software HP per il 5590.`,
    ja: `HP は ScanJet 5590 用の Windows 11 ドライバーを提供しておらず、Windows 11 に更新した PC ではまったく認識されませんでしたが、HP の旧 5590 用ソフトウェアを入れるという助言のあと、再び使えるようになったという返信があります。`,
    nl: `HP heeft geen Windows 11-driver voor de ScanJet 5590 en een naar Windows 11 bijgewerkte pc zag hem helemaal niet, maar volgens een reactie in het topic werkte de scanner weer na het advies om HP's oudere 5590-software te installeren.`,
    pt: `A HP não tem driver de Windows 11 para o ScanJet 5590 e um PC atualizado para o Windows 11 nem o detectava, mas uma resposta no tópico diz que ele voltou a funcionar após o conselho de instalar o software antigo da HP para o 5590.`,
    tr: `HP'nin ScanJet 5590 için Windows 11 sürücüsü yok ve Windows 11'e yükseltilen bir bilgisayar tarayıcıyı hiç görmedi; ancak konudaki bir yanıta göre HP'nin eski 5590 yazılımını kurma önerisinden sonra tarayıcı yeniden çalıştı.`,
  },
  steps: {
    en: ['Open Device Manager and check whether the scanner shows up with a warning icon.', `Install HP's older ScanJet 5590 software (the basic or the full package) from HP, knowing it was not made for Windows 11.`],
    de: ['Im Geräte-Manager prüfen, ob der Scanner mit einem Warnsymbol erscheint.', 'HPs ältere ScanJet-5590-Software (Basis- oder Vollpaket) von HP installieren; sie wurde nicht für Windows 11 entwickelt.'],
    fr: [`Ouvrez le Gestionnaire de périphériques et vérifiez si le scanner apparaît avec une icône d'avertissement.`, `Installez l'ancien logiciel ScanJet 5590 de HP (pack de base ou complet) depuis HP, sachant qu'il n'a pas été conçu pour Windows 11.`],
    es: ['Abre el Administrador de dispositivos y comprueba si el escáner aparece con un icono de advertencia.', 'Instala desde HP el software antiguo del ScanJet 5590 (paquete básico o completo), teniendo en cuenta que no se hizo para Windows 11.'],
    it: ['Apri Gestione dispositivi e controlla se lo scanner compare con un\'icona di avviso.', 'Installa da HP il vecchio software dello ScanJet 5590 (pacchetto base o completo), sapendo che non è stato creato per Windows 11.'],
    ja: ['デバイスマネージャーを開き、スキャナーが警告アイコン付きで表示されているか確認します。', 'HP から旧 ScanJet 5590 用ソフトウェア（基本版または完全版）を入れます。Windows 11 向けに作られたものではない点に注意してください。'],
    nl: ['Open Apparaatbeheer en kijk of de scanner er met een waarschuwingspictogram staat.', `Installeer HP's oudere ScanJet 5590-software (basis- of volledig pakket) van HP; die is niet voor Windows 11 gemaakt.`],
    pt: ['Abra o Gerenciador de Dispositivos e veja se o scanner aparece com um ícone de aviso.', 'Instale, a partir da HP, o software antigo do ScanJet 5590 (pacote básico ou completo), sabendo que ele não foi feito para o Windows 11.'],
    tr: [`Aygıt Yöneticisi'ni açıp tarayıcının uyarı simgesiyle görünüp görünmediğine bak.`, `HP'nin eski ScanJet 5590 yazılımını (temel ya da tam paket) HP'den kur; bu yazılımın Windows 11 için yapılmadığını unutma.`],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/5af90fff-fd7d-46de-85e0-abf037690d29/widnows-11-not-seeing-my-hp-scanjet-5590-scanner?forum=windows-all' },
  reported: '2024-02',
};

// ---------------------------------------------------------------- Brother support statements

const BROTHER_W11_LASER = 'https://support.brother.com/g/b/oscontents.aspx?c=us&lang=en&ossid=13';
const BROTHER_W11_INKJET = 'https://support.brother.com/g/b/oscontents.aspx?c=us&lang=en&ossid=14';

export function brotherW11(model: string, url: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Brother's Windows 11 support statement lists the ${model} among its supported models and links to the downloads for it.`,
      de: `Brother führt den ${model} in seiner Windows-11-Übersicht unter den unterstützten Modellen und verlinkt dort die passenden Downloads.`,
      fr: `Brother cite la ${model} parmi les modèles pris en charge dans sa déclaration de compatibilité Windows 11, avec un lien vers ses téléchargements.`,
      es: `Brother incluye la ${model} entre los modelos compatibles en su declaración sobre Windows 11 y enlaza a sus descargas.`,
      it: `Brother elenca la ${model} tra i modelli supportati nella sua dichiarazione su Windows 11, con il link ai relativi download.`,
      ja: `Brother の Windows 11 対応状況ページでは、${model} が対応機種として掲載され、ダウンロードページへのリンクも用意されています。`,
      nl: `Brother noemt de ${model} in zijn Windows 11-overzicht bij de ondersteunde modellen en linkt naar de bijbehorende downloads.`,
      pt: `A Brother inclui a ${model} entre os modelos compatíveis em sua declaração sobre o Windows 11, com link para os downloads.`,
      tr: `Brother, Windows 11 destek sayfasında ${model} modelini desteklenenler arasında gösteriyor ve indirme sayfasına bağlantı veriyor.`,
    },
    source: { label: 'Brother: Windows 11 support statement', url },
  };
}

/** The "D" pages cover the series; Brother's US list names the wireless "DW" version. */
function brotherTahoe(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Brother lists the ${model}, the wireless version, as supported on macOS Tahoe 26 and recommends printing through AirPrint.`,
      de: `Brother führt den ${model}, die WLAN-Version, als unter macOS Tahoe 26 unterstützt und empfiehlt das Drucken über AirPrint.`,
      fr: `Brother indique que la ${model}, la version sans fil, est prise en charge sous macOS Tahoe 26 et recommande d'imprimer via AirPrint.`,
      es: `Brother indica que la ${model}, la versión inalámbrica, es compatible con macOS Tahoe 26 y recomienda imprimir mediante AirPrint.`,
      it: `Brother indica la ${model}, la versione wireless, come supportata su macOS Tahoe 26 e consiglia di stampare tramite AirPrint.`,
      ja: `Brother は無線 LAN 対応版の ${model} を macOS Tahoe 26 対応機種として掲載し、AirPrint での印刷を推奨しています。`,
      nl: `Brother noemt de ${model}, de draadloze versie, als ondersteund op macOS Tahoe 26 en raadt aan via AirPrint te printen.`,
      pt: `A Brother lista a ${model}, a versão sem fio, como compatível com o macOS Tahoe 26 e recomenda imprimir pelo AirPrint.`,
      tr: `Brother, kablosuz sürüm olan ${model} modelini macOS Tahoe 26'da destekleniyor olarak listeliyor ve AirPrint ile yazdırmayı öneriyor.`,
    },
    source: { label: 'Brother: macOS Tahoe 26 support statement', url: 'https://support.brother.com/g/b/oscontents.aspx?c=us&lang=en&ossid=43' },
  };
}

const hl2270Arm: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `On Windows 11 ARM laptops (Snapdragon) Brother has no driver for the HL-2270DW and it shows "Driver is unavailable"; one owner got it printing with Xerox's ARM64 Global Print Driver instead.`,
    de: `Auf Windows-11-Laptops mit ARM-Prozessor (Snapdragon) hat Brother keinen Treiber für den HL-2270DW, es erscheint „Treiber ist nicht verfügbar“; ein Besitzer druckt stattdessen mit dem ARM64-Treiber Xerox Global Print Driver.`,
    fr: `Sur les portables Windows 11 ARM (Snapdragon), Brother n'a pas de pilote pour la HL-2270DW, signalée comme « pilote non disponible » ; un propriétaire imprime grâce au Global Print Driver ARM64 de Xerox.`,
    es: `En portátiles con Windows 11 ARM (Snapdragon), Brother no tiene controlador para la HL-2270DW y aparece como no disponible; un propietario logró imprimir con el Global Print Driver ARM64 de Xerox.`,
    it: `Sui portatili Windows 11 ARM (Snapdragon) Brother non ha un driver per la HL-2270DW, che risulta non disponibile; un proprietario è riuscito a stampare con il Global Print Driver ARM64 di Xerox.`,
    ja: `ARM 版 Windows 11（Snapdragon 搭載ノート PC）には HL-2270DW 用の Brother ドライバーがなく、「ドライバーは利用できません」と表示されます。代わりに Xerox の ARM64 用 Global Print Driver で印刷できたという所有者がいます。`,
    nl: `Voor Windows 11 ARM-laptops (Snapdragon) heeft Brother geen driver voor de HL-2270DW en meldt Windows dat die niet beschikbaar is; één eigenaar kreeg hem aan het printen met de ARM64-versie van Xerox' Global Print Driver.`,
    pt: `Em notebooks com Windows 11 ARM (Snapdragon), a Brother não tem driver para a HL-2270DW, que aparece como indisponível; um dono conseguiu imprimir com o Global Print Driver ARM64 da Xerox.`,
    tr: `ARM işlemcili Windows 11 dizüstülerde (Snapdragon) Brother'ın HL-2270DW için sürücüsü yok ve "sürücü kullanılamıyor" görünüyor; bir kullanıcı bunun yerine Xerox'un ARM64 Global Print Driver'ıyla yazdırmayı başardı.`,
  },
  steps: {
    en: [`Download the V3 Xerox Global Print Driver PCL6 for Windows 11 ARM64 from Xerox's support site and use it for the printer.`, 'Set the driver to Black & White.', `Set the printer's automatic duplex printing to 1-sided.`, 'Keep Print Optimization disabled, and do not reset the driver to its defaults.'],
    de: ['Den V3 Xerox Global Print Driver PCL6 für Windows 11 ARM64 von Xerox\' Supportseite laden und für den Drucker verwenden.', 'Den Treiber auf Schwarzweiß stellen.', 'Den automatischen Duplexdruck des Druckers auf einseitig stellen.', '„Print Optimization“ deaktiviert lassen und den Treiber nicht auf Standardwerte zurücksetzen.'],
    fr: [`Téléchargez le Xerox Global Print Driver V3 PCL6 pour Windows 11 ARM64 sur le site d'assistance Xerox et utilisez-le pour l'imprimante.`, 'Réglez le pilote sur Noir et blanc.', `Réglez l'impression recto verso automatique de l'imprimante sur recto.`, `Laissez « Print Optimization » désactivé et ne rétablissez pas les réglages par défaut du pilote.`],
    es: ['Descarga el Xerox Global Print Driver V3 PCL6 para Windows 11 ARM64 del sitio de soporte de Xerox y úsalo para la impresora.', 'Configura el controlador en blanco y negro.', 'Pon la impresión dúplex automática de la impresora a una cara.', 'Deja «Print Optimization» desactivado y no restablezcas los valores predeterminados del controlador.'],
    it: ['Scarica Xerox Global Print Driver V3 PCL6 per Windows 11 ARM64 dal sito di supporto Xerox e usalo per la stampante.', 'Imposta il driver su bianco e nero.', 'Imposta la stampa fronte/retro automatica della stampante su un solo lato.', 'Lascia "Print Optimization" disattivato e non ripristinare le impostazioni predefinite del driver.'],
    ja: ['Xerox のサポートサイトから Windows 11 ARM64 用の V3 Xerox Global Print Driver PCL6 をダウンロードし、このプリンターに割り当てます。', 'ドライバーを白黒に設定します。', 'プリンターの自動両面印刷を片面に設定します。', '「Print Optimization」は無効のままにし、ドライバーを初期設定に戻さないようにします。'],
    nl: ['Download de V3 Xerox Global Print Driver PCL6 voor Windows 11 ARM64 van de Xerox-supportsite en gebruik die voor de printer.', 'Zet de driver op zwart-wit.', 'Zet het automatisch dubbelzijdig printen van de printer op enkelzijdig.', 'Laat "Print Optimization" uitgeschakeld en zet de driver niet terug naar de standaardinstellingen.'],
    pt: ['Baixe o Xerox Global Print Driver V3 PCL6 para Windows 11 ARM64 no site de suporte da Xerox e use-o para a impressora.', 'Configure o driver para preto e branco.', 'Ajuste a impressão frente e verso automática da impressora para um lado só.', 'Mantenha "Print Optimization" desativado e não restaure os padrões do driver.'],
    tr: [`Xerox destek sitesinden Windows 11 ARM64 için V3 Xerox Global Print Driver PCL6'yı indirip yazıcıda bu sürücüyü kullan.`, 'Sürücüyü siyah beyaza ayarla.', 'Yazıcının otomatik çift taraflı baskısını tek tarafa al.', '"Print Optimization" ayarını kapalı tut ve sürücüyü varsayılanlara sıfırlama.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/5650102/brother-hl-2270dw-driver-not-working-with-win-11-a' },
  reported: '2026-09',
};

// ---------------------------------------------------------------- Roland / BOSS

const ROLAND_WIN = { label: 'Roland: compatibility with Windows', url: 'https://www.roland.com/us/support/support_news/25090811win1' };

const octaW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `Roland's Windows compatibility list marks the OCTA-CAPTURE (UA-1010) as working on Windows 11 with the driver downloaded from Roland.`,
    de: `Rolands Windows-Kompatibilitätsliste führt die OCTA-CAPTURE (UA-1010) als unter Windows 11 lauffähig, mit dem Treiber von Rolands Website.`,
    fr: `La liste de compatibilité Windows de Roland indique que l'OCTA-CAPTURE (UA-1010) fonctionne sous Windows 11 avec le pilote à télécharger chez Roland.`,
    es: `La lista de compatibilidad con Windows de Roland indica que la OCTA-CAPTURE (UA-1010) funciona en Windows 11 con el controlador descargado de Roland.`,
    it: `L'elenco di compatibilità Windows di Roland indica la OCTA-CAPTURE (UA-1010) come funzionante su Windows 11 con il driver scaricato da Roland.`,
    ja: `Roland の Windows 対応表では、OCTA-CAPTURE（UA-1010）は Roland のサイトからドライバーをダウンロードすれば Windows 11 で使えるとされています。`,
    nl: `Volgens Rolands Windows-compatibiliteitslijst werkt de OCTA-CAPTURE (UA-1010) op Windows 11 met de driver die je bij Roland downloadt.`,
    pt: `A lista de compatibilidade com Windows da Roland indica que a OCTA-CAPTURE (UA-1010) funciona no Windows 11 com o driver baixado da Roland.`,
    tr: `Roland'ın Windows uyumluluk listesine göre OCTA-CAPTURE (UA-1010), Roland'dan indirilen sürücüyle Windows 11'de çalışıyor.`,
  },
  source: ROLAND_WIN,
  reported: '2026-10',
};

const octaMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: `Roland lists the OCTA-CAPTURE as compatible with macOS 27 Golden Gate, 26 Tahoe and 15 Sequoia, using the driver from its website.`,
    de: `Roland führt die OCTA-CAPTURE als kompatibel mit macOS 27 Golden Gate, 26 Tahoe und 15 Sequoia, jeweils mit dem Treiber von der Website.`,
    fr: `Roland indique que l'OCTA-CAPTURE est compatible avec macOS 27 Golden Gate, 26 Tahoe et 15 Sequoia, avec le pilote proposé sur son site.`,
    es: `Roland indica que la OCTA-CAPTURE es compatible con macOS 27 Golden Gate, 26 Tahoe y 15 Sequoia usando el controlador de su web.`,
    it: `Roland indica la OCTA-CAPTURE come compatibile con macOS 27 Golden Gate, 26 Tahoe e 15 Sequoia, usando il driver del suo sito.`,
    ja: `Roland は、サイトで配布しているドライバーを使うことで OCTA-CAPTURE が macOS 27 Golden Gate、26 Tahoe、15 Sequoia に対応するとしています。`,
    nl: `Roland noemt de OCTA-CAPTURE compatibel met macOS 27 Golden Gate, 26 Tahoe en 15 Sequoia, met de driver van de eigen website.`,
    pt: `A Roland indica a OCTA-CAPTURE como compatível com o macOS 27 Golden Gate, 26 Tahoe e 15 Sequoia, usando o driver do seu site.`,
    tr: `Roland, OCTA-CAPTURE'ı kendi sitesindeki sürücüyle macOS 27 Golden Gate, 26 Tahoe ve 15 Sequoia ile uyumlu gösteriyor.`,
  },
  source: { label: 'Roland: compatibility with macOS', url: 'https://www.roland.com/global/support/support_news/25090811m1/' },
  reported: '2026-11',
};

const duoMk2W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: `Roland's compatibility list says "No" for both the original DUO-CAPTURE (UA-11) and the mk2 on Windows 11; only the larger DUO-CAPTURE EX is supported.`,
    de: `Rolands Kompatibilitätsliste sagt für Windows 11 sowohl bei der ursprünglichen DUO-CAPTURE (UA-11) als auch bei der mk2 „Nein“; nur die größere DUO-CAPTURE EX wird unterstützt.`,
    fr: `La liste de compatibilité de Roland indique « non » sous Windows 11 pour la DUO-CAPTURE d'origine (UA-11) comme pour la mk2 ; seule la DUO-CAPTURE EX, plus grande, est prise en charge.`,
    es: `La lista de compatibilidad de Roland dice «no» en Windows 11 tanto para la DUO-CAPTURE original (UA-11) como para la mk2; solo la DUO-CAPTURE EX, más grande, es compatible.`,
    it: `L'elenco di compatibilità di Roland riporta "No" per Windows 11 sia per la DUO-CAPTURE originale (UA-11) sia per la mk2; è supportata solo la più grande DUO-CAPTURE EX.`,
    ja: `Roland の対応表では、初代 DUO-CAPTURE（UA-11）も mk2 も Windows 11 は「非対応」で、対応しているのは上位の DUO-CAPTURE EX だけです。`,
    nl: `Rolands compatibiliteitslijst zegt "nee" voor Windows 11 bij zowel de oorspronkelijke DUO-CAPTURE (UA-11) als de mk2; alleen de grotere DUO-CAPTURE EX wordt ondersteund.`,
    pt: `A lista de compatibilidade da Roland diz "não" para o Windows 11 tanto na DUO-CAPTURE original (UA-11) quanto na mk2; só a DUO-CAPTURE EX, maior, é compatível.`,
    tr: `Roland'ın uyumluluk listesinde Windows 11 için hem ilk DUO-CAPTURE (UA-11) hem de mk2 "hayır" olarak geçiyor; yalnızca daha büyük olan DUO-CAPTURE EX destekleniyor.`,
  },
  source: ROLAND_WIN,
  reported: '2026-10',
};

const gt1W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `BOSS lists both the GT-1's USB driver and its editor software as compatible with Windows 11, as downloads from its site; ARM-based PCs are not supported.`,
    de: `BOSS führt sowohl den USB-Treiber als auch die Editor-Software des GT-1 als Windows-11-kompatibel, beides als Download auf der Website; PCs mit ARM-Prozessor werden nicht unterstützt.`,
    fr: `BOSS indique que le pilote USB du GT-1 et son logiciel d'édition sont compatibles avec Windows 11, à télécharger sur son site ; les PC à processeur ARM ne sont pas pris en charge.`,
    es: `BOSS indica que tanto el controlador USB de la GT-1 como su software de edición son compatibles con Windows 11, descargables de su web; los PC con procesador ARM no son compatibles.`,
    it: `BOSS indica sia il driver USB della GT-1 sia il software di editing come compatibili con Windows 11, scaricabili dal suo sito; i PC con processore ARM non sono supportati.`,
    ja: `BOSS は GT-1 の USB ドライバーと専用エディターの両方を Windows 11 対応（サイトからダウンロード）としています。ARM 搭載 PC には対応していません。`,
    nl: `BOSS noemt zowel de USB-driver als de editorsoftware van de GT-1 compatibel met Windows 11, te downloaden van de eigen site; pc's met ARM-processor worden niet ondersteund.`,
    pt: `A BOSS indica tanto o driver USB da GT-1 quanto o software de edição como compatíveis com o Windows 11, para baixar no site; PCs com processador ARM não são compatíveis.`,
    tr: `BOSS, GT-1'in hem USB sürücüsünü hem de düzenleme yazılımını Windows 11 uyumlu gösteriyor; ikisi de sitesinden indiriliyor. ARM işlemcili bilgisayarlar desteklenmiyor.`,
  },
  source: { label: 'BOSS: compatibility with Windows', url: 'https://www.boss.info/au/support/support_news/25090811win1' },
  reported: '2026-10',
};

const gt1Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: `BOSS confirms the GT-1's driver and editor on macOS 26 Tahoe and 15 Sequoia; macOS 27 Golden Gate was still marked as under testing at the end of October 2026.`,
    de: `BOSS bestätigt Treiber und Editor des GT-1 für macOS 26 Tahoe und 15 Sequoia; macOS 27 Golden Gate war Ende Oktober 2026 noch als „im Test“ gekennzeichnet.`,
    fr: `BOSS confirme le pilote et l'éditeur du GT-1 sous macOS 26 Tahoe et 15 Sequoia ; macOS 27 Golden Gate était encore en cours de test fin octobre 2026.`,
    es: `BOSS confirma el controlador y el editor de la GT-1 en macOS 26 Tahoe y 15 Sequoia; macOS 27 Golden Gate seguía en pruebas a finales de octubre de 2026.`,
    it: `BOSS conferma driver ed editor della GT-1 su macOS 26 Tahoe e 15 Sequoia; macOS 27 Golden Gate risultava ancora in fase di test a fine ottobre 2026.`,
    ja: `BOSS は GT-1 のドライバーとエディターが macOS 26 Tahoe と 15 Sequoia に対応するとしています。macOS 27 Golden Gate は 2026 年 10 月末時点でまだ検証中でした。`,
    nl: `BOSS bevestigt de driver en editor van de GT-1 op macOS 26 Tahoe en 15 Sequoia; macOS 27 Golden Gate stond eind oktober 2026 nog als "in test" vermeld.`,
    pt: `A BOSS confirma o driver e o editor da GT-1 no macOS 26 Tahoe e 15 Sequoia; o macOS 27 Golden Gate ainda constava como em teste no fim de outubro de 2026.`,
    tr: `BOSS, GT-1'in sürücüsünü ve düzenleyicisini macOS 26 Tahoe ve 15 Sequoia için onaylıyor; macOS 27 Golden Gate, Ekim 2026 sonunda hâlâ test aşamasında görünüyordu.`,
  },
  source: { label: 'BOSS: compatibility with macOS', url: 'https://www.boss.info/global/support/support_news/25090811m1/' },
  reported: '2026-10',
};

// ---------------------------------------------------------------- Webcams

const c525W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: `The C525 can refuse to start on Windows 11 because a security setting blocks Logitech's own driver; switching to Windows' generic USB video driver got it working again.`,
    de: `Die C525 startet unter Windows 11 teils nicht, weil eine Sicherheitseinstellung Logitechs eigenen Treiber blockiert; der Wechsel zum generischen USB-Videotreiber von Windows brachte sie wieder zum Laufen.`,
    fr: `La C525 peut refuser de démarrer sous Windows 11 parce qu'un réglage de sécurité bloque le pilote de Logitech ; le passage au pilote vidéo USB générique de Windows l'a remise en marche.`,
    es: `La C525 puede no arrancar en Windows 11 porque un ajuste de seguridad bloquea el controlador de Logitech; al cambiar al controlador de vídeo USB genérico de Windows volvió a funcionar.`,
    it: `La C525 può non avviarsi su Windows 11 perché un'impostazione di sicurezza blocca il driver di Logitech; passando al driver video USB generico di Windows ha ripreso a funzionare.`,
    ja: `C525 は、セキュリティ設定が Logitech 純正ドライバーをブロックするため Windows 11 で起動しないことがありますが、Windows 標準の USB ビデオドライバーに切り替えると再び使えるようになったと報告されています。`,
    nl: `De C525 start op Windows 11 soms niet omdat een beveiligingsinstelling Logitechs eigen driver blokkeert; met de algemene USB-videodriver van Windows werkte hij weer.`,
    pt: `A C525 pode não iniciar no Windows 11 porque uma configuração de segurança bloqueia o driver da Logitech; ao trocar para o driver de vídeo USB genérico do Windows, ela voltou a funcionar.`,
    tr: `Bir güvenlik ayarı Logitech'in kendi sürücüsünü engellediği için C525 Windows 11'de açılmayabiliyor; Windows'un genel USB video sürücüsüne geçince yeniden çalıştı.`,
  },
  steps: {
    en: ['In Device Manager, find the camera under imaging devices or cameras.', 'Right-click it and choose Update driver › Browse my computer › Let me pick from a list.', 'Select "USB Video Device", then do the same for the microphone with the generic USB audio driver.'],
    de: ['Im Geräte-Manager die Kamera unter Bildverarbeitungsgeräten oder Kameras suchen.', 'Rechtsklick › Treiber aktualisieren › Auf meinem Computer suchen › Aus einer Liste auswählen.', '„USB-Videogerät“ wählen und danach für das Mikrofon ebenso den generischen USB-Audiotreiber.'],
    fr: [`Dans le Gestionnaire de périphériques, trouvez la caméra sous Périphériques d'acquisition d'images ou Caméras.`, 'Clic droit › Mettre à jour le pilote › Rechercher sur mon ordinateur › Choisir parmi une liste.', 'Sélectionnez « Périphérique vidéo USB », puis faites de même pour le micro avec le pilote audio USB générique.'],
    es: ['En el Administrador de dispositivos, busca la cámara en dispositivos de imagen o cámaras.', 'Clic derecho › Actualizar controlador › Buscar en mi equipo › Elegir de una lista.', 'Selecciona «Dispositivo de vídeo USB» y haz lo mismo con el micrófono y el controlador de audio USB genérico.'],
    it: ['In Gestione dispositivi trova la webcam tra i dispositivi di acquisizione immagini o le fotocamere.', 'Clic destro › Aggiorna driver › Cerca nel computer › Scegli da un elenco.', 'Seleziona "Dispositivo video USB", poi fai lo stesso per il microfono con il driver audio USB generico.'],
    ja: ['デバイスマネージャーで、イメージングデバイスまたはカメラの中からこのカメラを探します。', '右クリックして「ドライバーの更新 › コンピューターを参照 › 一覧から選択」を選びます。', '「USB ビデオ デバイス」を選び、マイクも同じ手順で標準の USB オーディオドライバーに切り替えます。'],
    nl: ['Zoek de camera in Apparaatbeheer bij beeldapparaten of camera\'s.', 'Rechtsklik › Stuurprogramma bijwerken › Op mijn computer zoeken › Kiezen uit een lijst.', 'Kies "USB-videoapparaat" en doe hetzelfde voor de microfoon met de algemene USB-audiodriver.'],
    pt: ['No Gerenciador de Dispositivos, encontre a câmera em dispositivos de imagem ou câmeras.', 'Clique com o botão direito › Atualizar driver › Procurar no computador › Escolher em uma lista.', 'Selecione "Dispositivo de vídeo USB" e faça o mesmo com o microfone, usando o driver de áudio USB genérico.'],
    tr: [`Aygıt Yöneticisi'nde kamerayı görüntüleme aygıtları ya da kameralar altında bul.`, 'Sağ tıkla › Sürücüyü güncelleştir › Bilgisayarıma gözat › Listeden seç.', '"USB Video Aygıtı" seçeneğini seç, ardından mikrofon için de genel USB ses sürücüsüyle aynısını yap.'],
  },
  source: { label: 'Microsoft Q&A (French)', url: 'https://learn.microsoft.com/fr-fr/answers/questions/3884641/pilote-camera-logitech-c525-pour-windows-11' },
  reported: '2025-05',
};

const hd5000W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: `An owner whose HD-5000 had stopped working on a Windows 10 PC plugged it into a Windows 11 laptop, where it was recognised and worked in the Camera app.`,
    de: `Ein Besitzer, dessen HD-5000 an einem Windows-10-PC nicht mehr lief, schloss sie an einen Windows-11-Laptop an; dort wurde sie erkannt und funktionierte in der Kamera-App.`,
    fr: `Un propriétaire dont la HD-5000 ne marchait plus sur un PC Windows 10 l'a branchée sur un portable Windows 11 : elle y a été reconnue et a fonctionné dans l'app Caméra.`,
    es: `Un propietario cuya HD-5000 dejó de funcionar en un PC con Windows 10 la conectó a un portátil con Windows 11, donde fue reconocida y funcionó en la app Cámara.`,
    it: `Un proprietario la cui HD-5000 non andava più su un PC Windows 10 l'ha collegata a un portatile Windows 11, dove è stata riconosciuta e ha funzionato nell'app Fotocamera.`,
    ja: `Windows 10 の PC で HD-5000 が使えなくなった所有者が Windows 11 のノート PC に接続したところ、認識され、カメラアプリで動作したとのことです。`,
    nl: `Een eigenaar bij wie de HD-5000 op een Windows 10-pc niet meer werkte, sloot hem aan op een Windows 11-laptop; daar werd hij herkend en werkte hij in de Camera-app.`,
    pt: `Um dono cuja HD-5000 parou de funcionar em um PC com Windows 10 a conectou a um notebook com Windows 11, onde ela foi reconhecida e funcionou no app Câmera.`,
    tr: `HD-5000'i Windows 10 bilgisayarında çalışmaz olan bir kullanıcı kamerayı Windows 11 dizüstüne taktı; kamera tanındı ve Kamera uygulamasında çalıştı.`,
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/questions/4003916/windows-11-and-lifecam-hd-5000-working' },
  reported: '2024-07',
};

// ---------------------------------------------------------------- Run

export const run20261216b: Device[] = [
  { slug: 'canon-pixma-mx410', type: 'printers', brand: 'Canon', model: 'PIXMA MX410', kind: INKJET_AIO, reports: [mx410W11] },
  { slug: 'epson-expression-home-xp-243', type: 'printers', brand: 'Epson', model: 'Expression Home XP-243', kind: INKJET_AIO, reports: [xp243W11] },
  { slug: 'hp-officejet-pro-8600-plus', type: 'printers', brand: 'HP', model: 'OfficeJet Pro 8600 Plus', kind: INKJET_AIO, reports: [oj8600W11] },
  { slug: 'hp-photosmart-7760', type: 'printers', brand: 'HP', model: 'Photosmart 7760', kind: PHOTO_PRINTER, reports: [ps7760W11] },
  { slug: 'brother-hl-2280dw', type: 'printers', brand: 'Brother', model: 'HL-2280DW', kind: LASER_AIO, reports: [brotherW11('HL-2280DW', BROTHER_W11_LASER)] },
  { slug: 'brother-mfc-j430w', type: 'printers', brand: 'Brother', model: 'MFC-J430W', kind: INKJET_AIO, reports: [brotherW11('MFC-J430W', BROTHER_W11_INKJET)] },
  { slug: 'roland-octa-capture', type: 'audio', brand: 'Roland', model: 'OCTA-CAPTURE (UA-1010)', kind: AUDIO_KIND, reports: [octaW11, octaMac] },
  { slug: 'roland-duo-capture-mk2', type: 'audio', brand: 'Roland', model: 'DUO-CAPTURE mk2 (UA-11-MK2)', kind: AUDIO_KIND, reports: [duoMk2W11] },
  { slug: 'boss-gt-1', type: 'audio', brand: 'BOSS', model: 'GT-1', kind: USB_PEDAL, reports: [gt1W11, gt1Mac] },
  { slug: 'logitech-c525', type: 'webcams', brand: 'Logitech', model: 'C525', kind: WEBCAM_KIND, reports: [c525W11] },
  { slug: 'microsoft-lifecam-hd-5000', type: 'webcams', brand: 'Microsoft', model: 'LifeCam HD-5000', kind: WEBCAM_KIND, reports: [hd5000W11] },
];

export const run20261216bExtra: Record<string, Report[]> = {
  'hp-scanjet-5590': [scanjet5590W11],
  'brother-hl-2270dw': [brotherW11('HL-2270DW', BROTHER_W11_LASER), hl2270Arm],
  'brother-hl-2240d': [brotherW11('HL-2240D', BROTHER_W11_LASER)],
  'brother-hl-l2340d': [brotherTahoe('HL-L2340DW')],
  'brother-hl-l2360d': [brotherTahoe('HL-L2360DW')],
};
