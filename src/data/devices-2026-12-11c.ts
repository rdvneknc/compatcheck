// Run 2026-12-11c: Windows 11 / macOS reports for older Canon PIXMA, SELPHY, Samsung SCX, HP LaserJet and CanoScan models.
// Every report links to the thread it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';

const AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const PHOTO: Localized<string> = { en: 'Compact photo printer', de: 'Kompakter Fotodrucker', fr: 'Imprimante photo compacte', es: 'Impresora fotográfica compacta', it: 'Stampante fotografica compatta', ja: 'コンパクトフォトプリンター', nl: 'Compacte fotoprinter', pt: 'Impressora fotográfica compacta', tr: 'Kompakt fotoğraf yazıcısı' };

/** Steps for reports whose fix is Microsoft's Windows Scan app. */
const windowsScanSteps: Localized<string[]> = {
  en: ['Install the free Windows Scan app ("Scan") from the Microsoft Store.', 'Open it, pick the scanner from the list and start the scan.'],
  de: ["Installiere die kostenlose App „Windows-Scan“ („Scan“) aus dem Microsoft Store.", 'Öffne sie, wähle den Scanner aus der Liste und starte den Scan.'],
  fr: ["Installez l'application gratuite Windows Scan (« Scan ») depuis le Microsoft Store.", 'Ouvrez-la, choisissez le scanner dans la liste et lancez la numérisation.'],
  es: ['Instala la app gratuita Escáner de Windows («Scan») desde Microsoft Store.', 'Ábrela, elige el escáner en la lista e inicia el escaneo.'],
  it: ["Installa l'app gratuita Scanner di Windows («Scan») dal Microsoft Store.", "Aprila, scegli lo scanner dall'elenco e avvia la scansione."],
  ja: ['Microsoft Store から無料の「Windows スキャン」（Scan）アプリをインストールします。', 'アプリを開き、一覧からスキャナーを選んでスキャンを開始します。'],
  nl: ['Installeer de gratis app Windows Scan ("Scan") uit de Microsoft Store.', 'Open hem, kies de scanner in de lijst en start het scannen.'],
  pt: ['Instale o app gratuito Windows Scan ("Scan") pela Microsoft Store.', 'Abra-o, escolha o scanner na lista e inicie a digitalização.'],
  tr: ["Microsoft Store'dan ücretsiz Windows Tarayıcı (\"Scan\") uygulamasını kur.", 'Uygulamayı aç, listeden tarayıcıyı seç ve taramayı başlat.'],
};

export const run20261211c: Device[] = [
  {
    slug: 'canon-pixma-mx492', type: 'printers', brand: 'Canon', model: 'PIXMA MX492', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: 'Printing kept working, but IJ Scan Utility failed with error 5,157,69; the owner could scan right away after switching to the Windows Scan app.',
          de: 'Das Drucken funktionierte weiter, IJ Scan Utility brach aber mit Fehler 5,157,69 ab; mit der App Windows-Scan konnte der Besitzer sofort scannen.',
          fr: "L'impression fonctionnait toujours, mais IJ Scan Utility échouait avec l'erreur 5,157,69 ; avec l'application Windows Scan, le propriétaire a pu numériser tout de suite.",
          es: 'La impresión seguía funcionando, pero IJ Scan Utility fallaba con el error 5,157,69; con la app Escáner de Windows el usuario pudo escanear al instante.',
          it: "La stampa continuava a funzionare, ma IJ Scan Utility dava l'errore 5,157,69; passando all'app Scanner di Windows il proprietario ha potuto scansionare subito.",
          ja: '印刷はできたものの IJ Scan Utility がエラー 5,157,69 で失敗しました。Windows スキャンアプリに切り替えると、すぐにスキャンできたとのことです。',
          nl: 'Afdrukken bleef werken, maar IJ Scan Utility gaf fout 5,157,69; met de app Windows Scan kon de eigenaar meteen scannen.',
          pt: 'A impressão continuou funcionando, mas o IJ Scan Utility falhava com o erro 5,157,69; com o app Windows Scan o dono conseguiu digitalizar na hora.',
          tr: 'Yazdırma çalışmaya devam etti ancak IJ Scan Utility 5,157,69 hatası verdi; Windows Tarayıcı uygulamasına geçen kullanıcı hemen tarama yapabildi.',
        },
        steps: windowsScanSteps,
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/PIXMA-MX492-no-longer-scans-on-Windows-11-with-IJ-Scan-Utility/td-p/546296' },
      },
    ],
  },
  {
    slug: 'canon-pixma-mx922', type: 'printers', brand: 'Canon', model: 'PIXMA MX922', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Scanning failed until the owner removed the old setup and reinstalled with Canon's full MX922 print-and-scan installer for Windows 11, which fixed it.",
          de: 'Das Scannen ging erst, nachdem der Besitzer die alte Installation entfernt und mit Canons komplettem Druck- und Scan-Installer für den MX922 unter Windows 11 neu installiert hatte.',
          fr: "La numérisation échouait jusqu'à ce que le propriétaire supprime l'ancienne installation et réinstalle avec le programme complet impression-numérisation MX922 de Canon pour Windows 11.",
          es: 'El escaneo fallaba hasta que el usuario quitó la instalación anterior y reinstaló con el instalador completo de impresión y escaneo MX922 de Canon para Windows 11.',
          it: "La scansione non funzionava finché il proprietario non ha rimosso la vecchia installazione e reinstallato con l'installer completo stampa e scansione MX922 di Canon per Windows 11.",
          ja: '古い環境を削除し、Canon の Windows 11 用 MX922 プリント＆スキャン一括インストーラーで入れ直すまでスキャンできませんでしたが、入れ直した後は解決しました。',
          nl: 'Scannen mislukte tot de eigenaar de oude installatie verwijderde en opnieuw installeerde met Canons volledige MX922-installatieprogramma voor printen en scannen onder Windows 11.',
          pt: 'A digitalização falhava até o dono remover a instalação antiga e reinstalar com o instalador completo de impressão e digitalização MX922 da Canon para Windows 11.',
          tr: 'Kullanıcı eski kurulumu kaldırıp Canon\'un Windows 11 için MX922 yazdırma ve tarama tam yükleyicisiyle yeniden kurana kadar tarama çalışmadı; sonra sorun çözüldü.',
        },
        steps: {
          en: ['If the printer was set up before: unplug it, remove it from Settings › Printers & scanners, uninstall the Canon software in Programs and Features and restart.', "Download the MX922 installer for Windows 11 from Canon's support site (it includes MP Drivers and IJ Scan Utility).", 'Over Wi-Fi, keep the printer on the same network as the PC; over USB, connect the cable only when the installer asks for it.'],
          de: ['Falls der Drucker schon eingerichtet war: Kabel abziehen, ihn unter Einstellungen › Drucker & Scanner entfernen, die Canon-Software unter Programme und Features deinstallieren und neu starten.', 'Lade den MX922-Installer für Windows 11 von Canons Support-Website herunter (enthält MP Drivers und IJ Scan Utility).', 'Per WLAN muss der Drucker im selben Netz wie der PC sein; per USB das Kabel erst anschließen, wenn der Installer dazu auffordert.'],
          fr: ["Si l'imprimante était déjà installée : débranchez-la, supprimez-la dans Paramètres › Imprimantes et scanners, désinstallez les logiciels Canon dans Programmes et fonctionnalités, puis redémarrez.", "Téléchargez le programme d'installation MX922 pour Windows 11 sur le site d'assistance de Canon (il contient MP Drivers et IJ Scan Utility).", "En Wi-Fi, laissez l'imprimante sur le même réseau que le PC ; en USB, ne branchez le câble que lorsque l'installateur le demande."],
          es: ['Si la impresora ya estaba instalada: desconéctala, quítala en Configuración › Impresoras y escáneres, desinstala el software de Canon en Programas y características y reinicia.', 'Descarga el instalador de la MX922 para Windows 11 desde el sitio de soporte de Canon (incluye MP Drivers e IJ Scan Utility).', 'Por Wi-Fi, deja la impresora en la misma red que el PC; por USB, conecta el cable solo cuando el instalador lo pida.'],
          it: ["Se la stampante era già installata: scollegala, rimuovila da Impostazioni › Stampanti e scanner, disinstalla il software Canon in Programmi e funzionalità e riavvia.", "Scarica l'installer della MX922 per Windows 11 dal sito di supporto Canon (include MP Drivers e IJ Scan Utility).", "In Wi-Fi tieni la stampante sulla stessa rete del PC; via USB collega il cavo solo quando l'installer lo chiede."],
          ja: ['以前に設定していた場合は、ケーブルを抜き、設定 › プリンターとスキャナーから削除し、プログラムと機能で Canon のソフトをアンインストールして再起動します。', 'Canon のサポートサイトから Windows 11 用 MX922 インストーラー（MP Drivers と IJ Scan Utility を含む）をダウンロードします。', 'Wi-Fi の場合はプリンターを PC と同じネットワークに接続し、USB の場合はインストーラーに指示されてからケーブルを接続します。'],
          nl: ['Was de printer al ingesteld: koppel hem los, verwijder hem via Instellingen › Printers en scanners, verwijder de Canon-software via Programma\'s en onderdelen en start opnieuw op.', 'Download het MX922-installatieprogramma voor Windows 11 van Canons supportsite (met MP Drivers en IJ Scan Utility).', 'Via wifi moet de printer op hetzelfde netwerk als de pc zitten; via USB sluit je de kabel pas aan als het installatieprogramma erom vraagt.'],
          pt: ['Se a impressora já estava instalada: desconecte-a, remova-a em Configurações › Impressoras e scanners, desinstale o software da Canon em Programas e Recursos e reinicie.', 'Baixe o instalador da MX922 para Windows 11 no site de suporte da Canon (inclui MP Drivers e IJ Scan Utility).', 'Por Wi-Fi, deixe a impressora na mesma rede do PC; por USB, conecte o cabo só quando o instalador pedir.'],
          tr: ['Yazıcı daha önce kurulduysa: kablosunu çıkar, Ayarlar › Yazıcılar ve tarayıcılar\'dan kaldır, Programlar ve Özellikler\'den Canon yazılımını kaldır ve yeniden başlat.', 'Canon destek sitesinden Windows 11 için MX922 yükleyicisini indir (MP Drivers ve IJ Scan Utility dahil).', 'Wi-Fi\'de yazıcıyı bilgisayarla aynı ağda tut; USB\'de kabloyu yalnızca yükleyici istediğinde bağla.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/PIXMA-MX922-Win-11-Scan-not-working/m-p/585242' },
        reported: '2026-02',
      },
    ],
  },
  {
    slug: 'canon-pixma-mp560', type: 'printers', brand: 'Canon', model: 'PIXMA MP560', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Canon says the retired MP560 is not supported on Windows 11, but two users got it working again with Canon's Windows 10 driver; a third said it did not help.",
          de: 'Laut Canon wird der eingestellte MP560 unter Windows 11 nicht unterstützt, zwei Nutzer brachten ihn aber mit Canons Windows-10-Treiber wieder zum Laufen; bei einem dritten half das nicht.',
          fr: "Selon Canon, la MP560 retirée n'est pas prise en charge sous Windows 11, mais deux utilisateurs l'ont refait fonctionner avec le pilote Windows 10 de Canon ; un troisième dit que cela n'a pas aidé.",
          es: 'Canon dice que la MP560, ya retirada, no es compatible con Windows 11, pero dos usuarios la hicieron funcionar con el controlador de Windows 10 de Canon; a un tercero no le sirvió.',
          it: 'Canon afferma che la MP560 ritirata non è supportata su Windows 11, ma due utenti l\'hanno fatta funzionare di nuovo con il driver Canon per Windows 10; a un terzo non è servito.',
          ja: 'Canon は販売終了した MP560 を Windows 11 非対応としていますが、2人のユーザーが Canon の Windows 10 用ドライバーで再び使えるようにしました。3人目には効果がありませんでした。',
          nl: 'Volgens Canon wordt de uit de handel genomen MP560 niet ondersteund op Windows 11, maar twee gebruikers kregen hem weer werkend met Canons Windows 10-driver; bij een derde hielp het niet.',
          pt: 'A Canon diz que a MP560, já descontinuada, não é compatível com o Windows 11, mas dois usuários a fizeram voltar a funcionar com o driver de Windows 10 da Canon; para um terceiro não adiantou.',
          tr: 'Canon desteği biten MP560\'ın Windows 11\'de desteklenmediğini söylüyor; ancak iki kullanıcı Canon\'un Windows 10 sürücüsüyle yazıcıyı yeniden çalıştırdı, üçüncü bir kullanıcıda işe yaramadı.',
        },
        steps: {
          en: ["On Canon's MP560 support page, choose Windows 10 in the operating system list and download the driver.", 'Install it; one user only succeeded after restarting the PC and running the installer again.'],
          de: ['Wähle auf Canons Support-Seite des MP560 Windows 10 in der Betriebssystemliste und lade den Treiber herunter.', 'Installiere ihn; bei einem Nutzer klappte es erst nach einem Neustart und einem zweiten Installationsversuch.'],
          fr: ["Sur la page d'assistance Canon de la MP560, choisissez Windows 10 dans la liste des systèmes et téléchargez le pilote.", "Installez-le ; un utilisateur n'a réussi qu'après avoir redémarré le PC et relancé l'installation."],
          es: ['En la página de soporte de Canon de la MP560, elige Windows 10 en la lista de sistemas y descarga el controlador.', 'Instálalo; un usuario solo lo logró tras reiniciar el PC y volver a ejecutar el instalador.'],
          it: ["Nella pagina di supporto Canon della MP560 scegli Windows 10 nell'elenco dei sistemi e scarica il driver.", "Installalo; un utente ci è riuscito solo dopo aver riavviato il PC ed eseguito di nuovo l'installer."],
          ja: ['Canon の MP560 サポートページで OS 一覧から Windows 10 を選び、ドライバーをダウンロードします。', 'インストールします。あるユーザーは PC を再起動してからインストーラーを再実行して、ようやく成功しました。'],
          nl: ['Kies op Canons supportpagina van de MP560 Windows 10 in de lijst met besturingssystemen en download de driver.', 'Installeer hem; bij een gebruiker lukte het pas na een herstart van de pc en een tweede installatiepoging.'],
          pt: ['Na página de suporte da Canon da MP560, escolha Windows 10 na lista de sistemas e baixe o driver.', 'Instale-o; um usuário só conseguiu depois de reiniciar o PC e executar o instalador de novo.'],
          tr: ['Canon\'un MP560 destek sayfasında işletim sistemi listesinden Windows 10\'u seç ve sürücüyü indir.', 'Sürücüyü kur; bir kullanıcı ancak bilgisayarı yeniden başlatıp yükleyiciyi tekrar çalıştırınca başarılı oldu.'],
        },
        source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/Pixma-MP560-and-Windows-11/m-p/396451' },
        reported: '2022-12',
      },
    ],
  },
  {
    slug: 'canon-pixma-mp640', type: 'printers', brand: 'Canon', model: 'PIXMA MP640', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "One user got scanning working on Windows 11 by installing Canon's Windows 10 drivers and scanning with MP Navigator EX; printing was not tested.",
          de: 'Ein Nutzer brachte das Scannen unter Windows 11 mit Canons Windows-10-Treibern und MP Navigator EX zum Laufen; das Drucken wurde nicht getestet.',
          fr: "Un utilisateur a fait fonctionner la numérisation sous Windows 11 en installant les pilotes Windows 10 de Canon et en numérisant avec MP Navigator EX ; l'impression n'a pas été testée.",
          es: 'Un usuario logró escanear en Windows 11 instalando los controladores de Windows 10 de Canon y usando MP Navigator EX; la impresión no se probó.',
          it: 'Un utente ha fatto funzionare la scansione su Windows 11 installando i driver Canon per Windows 10 e usando MP Navigator EX; la stampa non è stata provata.',
          ja: 'あるユーザーは Canon の Windows 10 用ドライバーを入れ、MP Navigator EX を使って Windows 11 でスキャンできるようにしました。印刷は試していません。',
          nl: 'Een gebruiker kreeg scannen werkend op Windows 11 met Canons Windows 10-drivers en MP Navigator EX; afdrukken is niet getest.',
          pt: 'Um usuário conseguiu digitalizar no Windows 11 instalando os drivers de Windows 10 da Canon e usando o MP Navigator EX; a impressão não foi testada.',
          tr: 'Bir kullanıcı Canon\'un Windows 10 sürücülerini kurup MP Navigator EX ile Windows 11\'de taramayı çalıştırdı; yazdırma denenmedi.',
        },
        steps: {
          en: ["Download the Windows 10 drivers and MP Navigator EX for the MP640 from Canon's support site.", 'Install them and scan from MP Navigator EX.'],
          de: ['Lade die Windows-10-Treiber und MP Navigator EX für den MP640 von Canons Support-Website herunter.', 'Installiere sie und scanne über MP Navigator EX.'],
          fr: ["Téléchargez les pilotes Windows 10 et MP Navigator EX de la MP640 sur le site d'assistance de Canon.", 'Installez-les et numérisez depuis MP Navigator EX.'],
          es: ['Descarga los controladores de Windows 10 y MP Navigator EX para la MP640 desde el sitio de soporte de Canon.', 'Instálalos y escanea desde MP Navigator EX.'],
          it: ['Scarica i driver per Windows 10 e MP Navigator EX della MP640 dal sito di supporto Canon.', 'Installali e scansiona da MP Navigator EX.'],
          ja: ['Canon のサポートサイトから MP640 用の Windows 10 ドライバーと MP Navigator EX をダウンロードします。', 'インストールし、MP Navigator EX からスキャンします。'],
          nl: ['Download de Windows 10-drivers en MP Navigator EX voor de MP640 van Canons supportsite.', 'Installeer ze en scan vanuit MP Navigator EX.'],
          pt: ['Baixe os drivers de Windows 10 e o MP Navigator EX da MP640 no site de suporte da Canon.', 'Instale-os e digitalize pelo MP Navigator EX.'],
          tr: ['Canon destek sitesinden MP640 için Windows 10 sürücülerini ve MP Navigator EX\'i indir.', 'Bunları kur ve MP Navigator EX üzerinden tara.'],
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/7258907' },
        reported: '2023-11',
      },
    ],
  },
  {
    slug: 'canon-selphy-cp1300', type: 'printers', brand: 'Canon', model: 'SELPHY CP1300', kind: PHOTO,
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: "Canon has no Windows 11 driver, but users report the Windows 10 driver works; one got Wi-Fi printing by installing over USB first, while others saw the installer hang at 50%.",
          de: 'Canon bietet keinen Windows-11-Treiber, laut Nutzern funktioniert aber der Windows-10-Treiber; einer bekam WLAN-Druck erst nach einer Installation per USB, bei anderen blieb der Installer bei 50 % hängen.',
          fr: "Canon ne propose pas de pilote Windows 11, mais des utilisateurs indiquent que le pilote Windows 10 fonctionne ; l'un a obtenu l'impression Wi-Fi en installant d'abord en USB, d'autres ont vu l'installation bloquer à 50 %.",
          es: 'Canon no tiene controlador de Windows 11, pero los usuarios dicen que el de Windows 10 funciona; uno consiguió imprimir por Wi-Fi instalando primero por USB y a otros el instalador se quedó en el 50 %.',
          it: "Canon non ha un driver per Windows 11, ma gli utenti riferiscono che quello per Windows 10 funziona; uno ha ottenuto la stampa via Wi-Fi installando prima via USB, ad altri l'installer si è bloccato al 50%.",
          ja: 'Canon の Windows 11 用ドライバーはありませんが、Windows 10 用ドライバーで動くという報告があります。先に USB でインストールして Wi-Fi 印刷できた人がいる一方、インストールが50％で止まったという人もいます。',
          nl: 'Canon heeft geen Windows 11-driver, maar gebruikers melden dat de Windows 10-driver werkt; één kreeg wifi-printen werkend door eerst via USB te installeren, bij anderen bleef de installatie op 50% hangen.',
          pt: 'A Canon não tem driver de Windows 11, mas usuários dizem que o de Windows 10 funciona; um conseguiu imprimir por Wi-Fi instalando primeiro via USB, e para outros o instalador travou em 50%.',
          tr: 'Canon\'un Windows 11 sürücüsü yok, ancak kullanıcılar Windows 10 sürücüsünün çalıştığını bildiriyor; biri önce USB ile kurarak Wi-Fi üzerinden yazdırabildi, bazılarında ise kurulum %50\'de takıldı.',
        },
        steps: {
          en: ['Remove any earlier CP1300 printer and software, then restart.', "Download the Windows 10 driver from Canon's SELPHY CP1300 support page.", 'Install it with the printer connected by USB; after that, add the printer again over Wi-Fi if you want wireless printing.'],
          de: ['Entferne einen vorhandenen CP1300-Drucker samt Software und starte neu.', 'Lade den Windows-10-Treiber von Canons Support-Seite des SELPHY CP1300 herunter.', 'Installiere ihn bei per USB angeschlossenem Drucker; füge den Drucker danach für kabelloses Drucken erneut per WLAN hinzu.'],
          fr: ["Supprimez l'imprimante CP1300 et ses logiciels déjà installés, puis redémarrez.", "Téléchargez le pilote Windows 10 sur la page d'assistance Canon de la SELPHY CP1300.", "Installez-le avec l'imprimante branchée en USB ; ensuite, ajoutez-la à nouveau en Wi-Fi si vous voulez imprimer sans fil."],
          es: ['Quita cualquier impresora CP1300 y su software instalados antes y reinicia.', 'Descarga el controlador de Windows 10 desde la página de soporte de Canon de la SELPHY CP1300.', 'Instálalo con la impresora conectada por USB; después, vuelve a añadirla por Wi-Fi si quieres imprimir sin cables.'],
          it: ['Rimuovi eventuali stampanti CP1300 e il relativo software già installati, poi riavvia.', 'Scarica il driver per Windows 10 dalla pagina di supporto Canon della SELPHY CP1300.', 'Installalo con la stampante collegata via USB; poi aggiungila di nuovo via Wi-Fi se vuoi stampare senza fili.'],
          ja: ['以前の CP1300 プリンターとソフトウェアを削除し、再起動します。', 'Canon の SELPHY CP1300 サポートページから Windows 10 用ドライバーをダウンロードします。', 'プリンターを USB で接続した状態でインストールし、無線で印刷したい場合はその後 Wi-Fi でプリンターを追加し直します。'],
          nl: ['Verwijder een eerdere CP1300-printer en software en start opnieuw op.', 'Download de Windows 10-driver van Canons supportpagina van de SELPHY CP1300.', 'Installeer hem met de printer via USB aangesloten; voeg de printer daarna opnieuw toe via wifi als je draadloos wilt printen.'],
          pt: ['Remova qualquer impressora CP1300 e software instalados antes e reinicie.', 'Baixe o driver de Windows 10 na página de suporte da Canon da SELPHY CP1300.', 'Instale-o com a impressora conectada por USB; depois, adicione-a de novo por Wi-Fi se quiser imprimir sem fio.'],
          tr: ['Önceden kurulu CP1300 yazıcısını ve yazılımını kaldır, ardından yeniden başlat.', 'Canon\'un SELPHY CP1300 destek sayfasından Windows 10 sürücüsünü indir.', 'Yazıcı USB ile bağlıyken kur; kablosuz yazdırmak istersen ardından yazıcıyı Wi-Fi üzerinden yeniden ekle.'],
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/6882878' },
        reported: '2023-08',
      },
    ],
  },
  {
    slug: 'samsung-scx-4300', type: 'printers', brand: 'Samsung', model: 'SCX-4300', kind: AIO,
    reports: [
      {
        system: 'windows-11', status: 'partial',
        summary: {
          en: 'On a Windows 11 24H2 PC scanning worked but printing failed, even with the Samsung Universal Print Driver 3.00.16; a test print from a 23H2 PC succeeded.',
          de: 'Auf einem PC mit Windows 11 24H2 funktionierte das Scannen, das Drucken aber nicht, auch nicht mit dem Samsung Universal Print Driver 3.00.16; eine Testseite von einem PC mit 23H2 klappte.',
          fr: "Sur un PC sous Windows 11 24H2, la numérisation marchait mais pas l'impression, même avec le Samsung Universal Print Driver 3.00.16 ; une page de test depuis un PC en 23H2 a réussi.",
          es: 'En un PC con Windows 11 24H2 el escaneo funcionaba pero la impresión no, ni siquiera con el Samsung Universal Print Driver 3.00.16; una página de prueba desde un PC con 23H2 sí salió.',
          it: 'Su un PC con Windows 11 24H2 la scansione funzionava ma la stampa no, nemmeno con il Samsung Universal Print Driver 3.00.16; una pagina di prova da un PC con 23H2 è riuscita.',
          ja: 'Windows 11 24H2 の PC ではスキャンはできたものの、Samsung Universal Print Driver 3.00.16 を使っても印刷できませんでした。23H2 の PC からはテスト印刷に成功しています。',
          nl: 'Op een pc met Windows 11 24H2 werkte scannen wel maar afdrukken niet, ook niet met de Samsung Universal Print Driver 3.00.16; een testpagina vanaf een pc met 23H2 lukte wel.',
          pt: 'Em um PC com Windows 11 24H2 a digitalização funcionava, mas a impressão não, nem com o Samsung Universal Print Driver 3.00.16; uma página de teste a partir de um PC com 23H2 saiu.',
          tr: 'Windows 11 24H2 yüklü bir bilgisayarda tarama çalıştı ama Samsung Universal Print Driver 3.00.16 ile bile yazdırma başarısız oldu; 23H2 yüklü bir bilgisayardan test sayfası yazdırılabildi.',
        },
        source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Cannot-print-with-SCX-4300-on-Win11-x64-24H2/m-p/9232655' },
      },
    ],
  },
  {
    slug: 'samsung-scx-4500', type: 'printers', brand: 'Samsung', model: 'SCX-4500', kind: AIO,
    reports: [
      {
        system: 'macos', status: 'workaround',
        summary: {
          en: "Apple's old Samsung Printer Drivers 2.6 package refuses to install on current macOS, but editing its version check lets it install; users report printing on Monterey and Sonoma.",
          de: 'Apples altes Paket „Samsung Printer Drivers 2.6“ lässt sich auf aktuellem macOS nicht installieren, nach Anpassen der Versionsprüfung aber schon; Nutzer melden Drucken unter Monterey und Sonoma.',
          fr: "L'ancien paquet Samsung Printer Drivers 2.6 d'Apple refuse de s'installer sur les macOS récents, mais en modifiant sa vérification de version il s'installe ; des utilisateurs impriment sous Monterey et Sonoma.",
          es: 'El antiguo paquete Samsung Printer Drivers 2.6 de Apple no se instala en macOS actuales, pero editando su comprobación de versión sí; hay usuarios que imprimen en Monterey y Sonoma.',
          it: 'Il vecchio pacchetto Samsung Printer Drivers 2.6 di Apple non si installa sui macOS recenti, ma modificandone il controllo di versione sì; alcuni utenti stampano su Monterey e Sonoma.',
          ja: 'Apple の古い「Samsung Printer Drivers 2.6」パッケージは最近の macOS ではインストールできませんが、バージョンチェックを書き換えるとインストールでき、Monterey と Sonoma で印刷できたという報告があります。',
          nl: 'Apples oude pakket Samsung Printer Drivers 2.6 weigert te installeren op recente macOS, maar na aanpassen van de versiecontrole lukt het wel; gebruikers melden printen op Monterey en Sonoma.',
          pt: 'O antigo pacote Samsung Printer Drivers 2.6 da Apple não instala nos macOS atuais, mas editando a verificação de versão ele instala; usuários relatam impressão no Monterey e no Sonoma.',
          tr: 'Apple\'ın eski Samsung Printer Drivers 2.6 paketi güncel macOS\'ta kurulmuyor; ancak sürüm kontrolü düzenlenince kurulabiliyor ve kullanıcılar Monterey ile Sonoma\'da yazdırabildiklerini bildiriyor.',
        },
        steps: {
          en: ["Download Apple's Samsung Printer Drivers v2.6 package from Apple's support site and open the .dmg.", 'In Terminal, unpack the .pkg with pkgutil --expand into a new folder.', 'Open the Distribution file in a text editor and raise the maximum macOS version in both system.compareVersions checks (from 11.0 to e.g. 15.0).', 'Repack it with pkgutil --flatten and install the new .pkg.'],
          de: ['Lade Apples Paket „Samsung Printer Drivers v2.6“ von Apples Support-Website herunter und öffne die .dmg.', 'Entpacke im Terminal die .pkg mit pkgutil --expand in einen neuen Ordner.', 'Öffne die Datei „Distribution“ in einem Texteditor und erhöhe in beiden system.compareVersions-Prüfungen die maximale macOS-Version (von 11.0 z. B. auf 15.0).', 'Packe sie mit pkgutil --flatten wieder und installiere die neue .pkg.'],
          fr: ["Téléchargez le paquet Samsung Printer Drivers v2.6 sur le site d'assistance d'Apple et ouvrez le .dmg.", 'Dans le Terminal, décompressez le .pkg avec pkgutil --expand dans un nouveau dossier.', 'Ouvrez le fichier Distribution dans un éditeur de texte et augmentez la version maximale de macOS dans les deux tests system.compareVersions (de 11.0 à 15.0 par exemple).', 'Recompressez avec pkgutil --flatten et installez le nouveau .pkg.'],
          es: ['Descarga el paquete Samsung Printer Drivers v2.6 desde el sitio de soporte de Apple y abre el .dmg.', 'En Terminal, descomprime el .pkg con pkgutil --expand en una carpeta nueva.', 'Abre el archivo Distribution en un editor de texto y sube la versión máxima de macOS en las dos comprobaciones system.compareVersions (de 11.0 a, por ejemplo, 15.0).', 'Vuelve a empaquetarlo con pkgutil --flatten e instala el nuevo .pkg.'],
          it: ['Scarica il pacchetto Samsung Printer Drivers v2.6 dal sito di supporto Apple e apri il .dmg.', 'Nel Terminale estrai il .pkg con pkgutil --expand in una nuova cartella.', 'Apri il file Distribution in un editor di testo e alza la versione massima di macOS in entrambi i controlli system.compareVersions (da 11.0 ad esempio a 15.0).', 'Ricompattalo con pkgutil --flatten e installa il nuovo .pkg.'],
          ja: ['Apple のサポートサイトから「Samsung Printer Drivers v2.6」パッケージをダウンロードし、.dmg を開きます。', 'ターミナルで pkgutil --expand を使い、.pkg を新しいフォルダーに展開します。', 'Distribution ファイルをテキストエディターで開き、2か所の system.compareVersions で macOS の上限バージョンを引き上げます（11.0 を 15.0 などに）。', 'pkgutil --flatten で再パッケージし、新しい .pkg をインストールします。'],
          nl: ['Download Apples pakket Samsung Printer Drivers v2.6 van Apples supportsite en open de .dmg.', 'Pak in Terminal de .pkg uit met pkgutil --expand naar een nieuwe map.', 'Open het bestand Distribution in een teksteditor en verhoog de maximale macOS-versie in beide system.compareVersions-controles (van 11.0 naar bijv. 15.0).', 'Pak het weer in met pkgutil --flatten en installeer de nieuwe .pkg.'],
          pt: ['Baixe o pacote Samsung Printer Drivers v2.6 no site de suporte da Apple e abra o .dmg.', 'No Terminal, descompacte o .pkg com pkgutil --expand em uma pasta nova.', 'Abra o arquivo Distribution em um editor de texto e aumente a versão máxima do macOS nas duas verificações system.compareVersions (de 11.0 para, por exemplo, 15.0).', 'Reempacote com pkgutil --flatten e instale o novo .pkg.'],
          tr: ['Apple destek sitesinden Samsung Printer Drivers v2.6 paketini indir ve .dmg dosyasını aç.', 'Terminal\'de pkgutil --expand ile .pkg dosyasını yeni bir klasöre aç.', 'Distribution dosyasını bir metin düzenleyicide aç ve iki system.compareVersions kontrolündeki en yüksek macOS sürümünü artır (11.0\'dan örneğin 15.0\'a).', 'pkgutil --flatten ile yeniden paketle ve yeni .pkg dosyasını kur.'],
        },
        source: { label: 'Apple Community', url: 'https://discussions.apple.com/thread/255112713' },
        reported: '2024-01',
      },
    ],
  },
];

export const run20261211cExtra: Record<string, Report[]> = {
  'hp-laserjet-p2035': [
    {
      system: 'windows-11', status: 'workaround',
      summary: {
        en: 'On a new Windows 11 PC the networked P2035n showed "Driver is not available" until the owner removed the hidden device and reinstalled with HP\'s model-specific P2035 driver.',
        de: 'Auf einem neuen Windows-11-PC zeigte der vernetzte P2035n „Treiber ist nicht verfügbar“, bis der Besitzer das versteckte Gerät entfernte und mit HPs modellspezifischem P2035-Treiber neu installierte.',
        fr: "Sur un nouveau PC Windows 11, la P2035n en réseau affichait « Pilote non disponible » jusqu'à ce que le propriétaire supprime le périphérique masqué et réinstalle le pilote P2035 propre au modèle fourni par HP.",
        es: 'En un PC nuevo con Windows 11, la P2035n en red mostraba «Controlador no disponible» hasta que el usuario quitó el dispositivo oculto y reinstaló con el controlador específico P2035 de HP.',
        it: 'Su un nuovo PC Windows 11 la P2035n in rete mostrava «Driver non disponibile» finché il proprietario non ha rimosso il dispositivo nascosto e reinstallato il driver HP specifico per la P2035.',
        ja: '新しい Windows 11 PC でネットワーク接続の P2035n が「ドライバーは利用できません」と表示されていましたが、隠れたデバイスを削除し、HP の P2035 専用ドライバーで入れ直すと動きました。',
        nl: 'Op een nieuwe Windows 11-pc toonde de netwerk-P2035n "Stuurprogramma is niet beschikbaar" tot de eigenaar het verborgen apparaat verwijderde en opnieuw installeerde met HP\'s modelspecifieke P2035-driver.',
        pt: 'Em um PC novo com Windows 11, a P2035n em rede mostrava "Driver indisponível" até o dono remover o dispositivo oculto e reinstalar com o driver específico P2035 da HP.',
        tr: 'Yeni bir Windows 11 bilgisayarda ağdaki P2035n "Sürücü kullanılamıyor" uyarısı verdi; kullanıcı gizli aygıtı kaldırıp HP\'nin P2035\'e özel sürücüsüyle yeniden kurunca çalıştı.',
      },
      steps: {
        en: ['Stop the Print Spooler service and the HP printer services.', 'In Device Manager choose View › Show hidden devices and remove the printer.', "Reinstall with HP's driver made for the P2035/P2035n (the ljP2035 GDI plug-and-play package for 64-bit Windows) from HP's support site."],
        de: ['Beende den Dienst „Druckwarteschlange“ und die HP-Druckerdienste.', 'Wähle im Geräte-Manager Ansicht › Ausgeblendete Geräte anzeigen und entferne den Drucker.', 'Installiere neu mit HPs Treiber speziell für P2035/P2035n (das ljP2035-GDI-Plug-and-Play-Paket für 64-Bit-Windows) von HPs Support-Website.'],
        fr: ["Arrêtez le service Spouleur d'impression et les services d'imprimante HP.", "Dans le Gestionnaire de périphériques, choisissez Affichage › Afficher les périphériques cachés et supprimez l'imprimante.", "Réinstallez avec le pilote HP conçu pour la P2035/P2035n (le paquet GDI plug-and-play ljP2035 pour Windows 64 bits) depuis le site d'assistance HP."],
        es: ['Detén el servicio Cola de impresión y los servicios de impresora de HP.', 'En el Administrador de dispositivos elige Ver › Mostrar dispositivos ocultos y quita la impresora.', 'Reinstala con el controlador de HP hecho para la P2035/P2035n (el paquete GDI plug-and-play ljP2035 para Windows de 64 bits) desde el sitio de soporte de HP.'],
        it: ['Arresta il servizio Spooler di stampa e i servizi delle stampanti HP.', 'In Gestione dispositivi scegli Visualizza › Mostra dispositivi nascosti e rimuovi la stampante.', 'Reinstalla con il driver HP pensato per la P2035/P2035n (il pacchetto GDI plug-and-play ljP2035 per Windows a 64 bit) dal sito di supporto HP.'],
        ja: ['Print Spooler サービスと HP プリンター関連のサービスを停止します。', 'デバイスマネージャーで 表示 › 非表示のデバイスの表示 を選び、プリンターを削除します。', 'HP のサポートサイトから P2035/P2035n 専用ドライバー（64ビット Windows 用 ljP2035 GDI プラグアンドプレイパッケージ）で入れ直します。'],
        nl: ['Stop de service Afdrukwachtrij en de HP-printerservices.', 'Kies in Apparaatbeheer Beeld › Verborgen apparaten weergeven en verwijder de printer.', 'Installeer opnieuw met HP\'s driver voor de P2035/P2035n (het ljP2035 GDI plug-and-play-pakket voor 64-bits Windows) van HP\'s supportsite.'],
        pt: ['Pare o serviço Spooler de Impressão e os serviços de impressora da HP.', 'No Gerenciador de Dispositivos escolha Exibir › Mostrar dispositivos ocultos e remova a impressora.', 'Reinstale com o driver da HP feito para a P2035/P2035n (o pacote GDI plug-and-play ljP2035 para Windows 64 bits) pelo site de suporte da HP.'],
        tr: ['Yazdırma Biriktiricisi (Print Spooler) hizmetini ve HP yazıcı hizmetlerini durdur.', 'Aygıt Yöneticisi\'nde Görünüm › Gizli aygıtları göster\'i seç ve yazıcıyı kaldır.', 'HP destek sitesinden P2035/P2035n\'e özel sürücüyle (64 bit Windows için ljP2035 GDI tak-çalıştır paketi) yeniden kur.'],
      },
      source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Can-t-install-HP-2035n-on-new-Windows-11-computer/m-p/8892333' },
      reported: '2023-10',
    },
  ],
  'canon-canoscan-lide-220': [
    {
      system: 'macos', status: 'works',
      summary: {
        en: 'After the macOS Sonoma 14 update, IJ Scan Utility2 2.4.0 stopped working with the LiDE 220; Canon\'s version 2.4.1 fixed it for several users, and IJ Scan Utility Lite also works.',
        de: 'Nach dem Update auf macOS Sonoma 14 funktionierte IJ Scan Utility2 2.4.0 nicht mehr mit dem LiDE 220; Canons Version 2.4.1 behob das bei mehreren Nutzern, IJ Scan Utility Lite funktioniert ebenfalls.',
        fr: "Après la mise à jour vers macOS Sonoma 14, IJ Scan Utility2 2.4.0 ne fonctionnait plus avec le LiDE 220 ; la version 2.4.1 de Canon a corrigé le problème pour plusieurs utilisateurs, et IJ Scan Utility Lite fonctionne aussi.",
        es: 'Tras actualizar a macOS Sonoma 14, IJ Scan Utility2 2.4.0 dejó de funcionar con el LiDE 220; la versión 2.4.1 de Canon lo solucionó para varios usuarios, y IJ Scan Utility Lite también funciona.',
        it: "Dopo l'aggiornamento a macOS Sonoma 14, IJ Scan Utility2 2.4.0 non funzionava più con il LiDE 220; la versione 2.4.1 di Canon ha risolto per diversi utenti, e funziona anche IJ Scan Utility Lite.",
        ja: 'macOS Sonoma 14 へのアップデート後、IJ Scan Utility2 2.4.0 が LiDE 220 で動かなくなりましたが、Canon のバージョン 2.4.1 で複数のユーザーが解決しました。IJ Scan Utility Lite でも使えます。',
        nl: 'Na de update naar macOS Sonoma 14 werkte IJ Scan Utility2 2.4.0 niet meer met de LiDE 220; Canons versie 2.4.1 loste het op voor meerdere gebruikers, en IJ Scan Utility Lite werkt ook.',
        pt: 'Depois da atualização para o macOS Sonoma 14, o IJ Scan Utility2 2.4.0 parou de funcionar com o LiDE 220; a versão 2.4.1 da Canon resolveu para vários usuários, e o IJ Scan Utility Lite também funciona.',
        tr: 'macOS Sonoma 14 güncellemesinden sonra IJ Scan Utility2 2.4.0 LiDE 220 ile çalışmayı bıraktı; Canon\'un 2.4.1 sürümü birçok kullanıcıda sorunu çözdü, IJ Scan Utility Lite de çalışıyor.',
      },
      steps: {
        en: ["From Canon's LiDE 220 support page, under macOS Sonoma 14, download IJ Scan Utility2 version 2.4.1 or later and install it.", 'Alternatively, scan with IJ Scan Utility Lite or with the built-in Image Capture app.'],
        de: ['Lade auf Canons Support-Seite des LiDE 220 unter macOS Sonoma 14 IJ Scan Utility2 ab Version 2.4.1 herunter und installiere es.', 'Alternativ mit IJ Scan Utility Lite oder der integrierten App „Digitale Bilder“ scannen.'],
        fr: ["Sur la page d'assistance Canon du LiDE 220, sous macOS Sonoma 14, téléchargez IJ Scan Utility2 en version 2.4.1 ou ultérieure et installez-le.", "Sinon, numérisez avec IJ Scan Utility Lite ou avec l'app intégrée Transfert d'images."],
        es: ['En la página de soporte de Canon del LiDE 220, en macOS Sonoma 14, descarga IJ Scan Utility2 versión 2.4.1 o posterior e instálalo.', 'Como alternativa, escanea con IJ Scan Utility Lite o con la app integrada Captura de Imagen.'],
        it: ['Nella pagina di supporto Canon del LiDE 220, sotto macOS Sonoma 14, scarica IJ Scan Utility2 versione 2.4.1 o successiva e installalo.', "In alternativa, scansiona con IJ Scan Utility Lite o con l'app integrata Acquisizione Immagine."],
        ja: ['Canon の LiDE 220 サポートページで macOS Sonoma 14 を選び、IJ Scan Utility2 バージョン 2.4.1 以降をダウンロードしてインストールします。', 'または IJ Scan Utility Lite や、標準の「イメージキャプチャ」アプリでスキャンします。'],
        nl: ['Download op Canons supportpagina van de LiDE 220, onder macOS Sonoma 14, IJ Scan Utility2 versie 2.4.1 of nieuwer en installeer het.', 'Of scan met IJ Scan Utility Lite of met de ingebouwde app Fotolader.'],
        pt: ['Na página de suporte da Canon do LiDE 220, em macOS Sonoma 14, baixe o IJ Scan Utility2 versão 2.4.1 ou posterior e instale.', 'Como alternativa, digitalize com o IJ Scan Utility Lite ou com o app integrado Captura de Imagem.'],
        tr: ['Canon\'un LiDE 220 destek sayfasında macOS Sonoma 14 altından IJ Scan Utility2 2.4.1 veya sonraki sürümü indirip kur.', 'Alternatif olarak IJ Scan Utility Lite ya da yerleşik Görüntü Yakalama uygulamasıyla tara.'],
      },
      source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/IJ-Scan-Utility2-not-working-after-upgrading-to-Mac-OS-Sonoma-14/td-p/438955' },
      reported: '2023-10',
    },
  ],
};
