// Run 2026-12-11f: Windows 11 / macOS reports for HP (ENVY, LaserJet, ScanJet), Brother lasers, Epson Perfection V-series scanners and Canon PIXMA iP2770.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';

const INKJET: Localized<string> = { en: 'Inkjet printer', de: 'Tintenstrahldrucker', fr: 'Imprimante jet d\'encre', es: 'Impresora de inyección de tinta', it: 'Stampante a getto d\'inchiostro', ja: 'インクジェットプリンター', nl: 'Inkjetprinter', pt: 'Impressora jato de tinta', tr: 'Mürekkep püskürtmeli yazıcı' };

const EPSON_W11_SRC = { label: 'Epson (official Windows 11 support list)', url: 'https://download.epson.com.sg/generic_brochures/Windows_11.pdf' };

function epsonW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Epson's official Windows 11 support list marks the ${model} as supported, so the current Epson Scan driver from the scanner's Epson support page is the one to install.`,
      de: `Epsons offizielle Windows-11-Kompatibilitätsliste führt den ${model} als unterstützt; installiere also den aktuellen Epson-Scan-Treiber von der Epson-Supportseite des Scanners.`,
      fr: `La liste officielle de compatibilité Windows 11 d'Epson indique le ${model} comme pris en charge : installez le pilote Epson Scan actuel depuis la page d'assistance Epson du scanner.`,
      es: `La lista oficial de compatibilidad con Windows 11 de Epson marca el ${model} como compatible, así que basta con instalar el controlador Epson Scan actual desde la página de soporte de Epson del escáner.`,
      it: `L'elenco ufficiale di compatibilità con Windows 11 di Epson indica lo ${model} come supportato: installa il driver Epson Scan attuale dalla pagina di supporto Epson dello scanner.`,
      ja: `Epson の公式 Windows 11 対応リストでは ${model} が「対応」とされているため、スキャナーの Epson サポートページから最新の Epson Scan ドライバーをインストールします。`,
      nl: `Epsons officiële Windows 11-compatibiliteitslijst noemt de ${model} ondersteund, dus installeer de actuele Epson Scan-driver van de Epson-supportpagina van de scanner.`,
      pt: `A lista oficial de compatibilidade com Windows 11 da Epson marca o ${model} como compatível, então basta instalar o driver Epson Scan atual da página de suporte da Epson do scanner.`,
      tr: `Epson'un resmi Windows 11 uyumluluk listesi ${model} modelini destekleniyor olarak gösteriyor; tarayıcının Epson destek sayfasındaki güncel Epson Scan sürücüsünü kurman yeterli.`,
    },
    source: EPSON_W11_SRC,
  };
}

export const run20261211f: Device[] = [
  {
    slug: 'canon-pixma-ip2770', type: 'printers', brand: 'Canon', model: 'PIXMA iP2770 / iP2772', kind: INKJET,
    reports: [
      {
        system: 'windows-11', status: 'works',
        summary: {
          en: "Canon's iP2700 series printer driver version 2.56c officially added Windows 11 support, so the iP2770 prints on Windows 11 with Canon's own driver.",
          de: 'Canons Druckertreiber Version 2.56c für die iP2700-Serie hat offiziell Windows-11-Unterstützung erhalten, der iP2770 druckt unter Windows 11 also mit Canons eigenem Treiber.',
          fr: "Le pilote d'imprimante Canon version 2.56c pour la série iP2700 a officiellement ajouté la prise en charge de Windows 11 : l'iP2770 imprime sous Windows 11 avec le pilote de Canon.",
          es: 'El controlador de impresora de Canon versión 2.56c para la serie iP2700 añadió oficialmente compatibilidad con Windows 11, así que la iP2770 imprime en Windows 11 con el propio controlador de Canon.',
          it: "Il driver di stampa Canon versione 2.56c per la serie iP2700 ha aggiunto ufficialmente il supporto a Windows 11, quindi la iP2770 stampa su Windows 11 con il driver di Canon.",
          ja: 'Canon の iP2700 シリーズ用プリンタードライバー Ver.2.56c で Windows 11 に正式対応したため、iP2770 は Canon 純正ドライバーで Windows 11 から印刷できます。',
          nl: 'Canons printerdriver versie 2.56c voor de iP2700-serie kreeg officieel Windows 11-ondersteuning, dus de iP2770 print onder Windows 11 met Canons eigen driver.',
          pt: 'O driver de impressora da Canon versão 2.56c para a série iP2700 passou a suportar oficialmente o Windows 11, então a iP2770 imprime no Windows 11 com o próprio driver da Canon.',
          tr: 'Canon\'un iP2700 serisi yazıcı sürücüsünün 2.56c sürümü resmi olarak Windows 11 desteği ekledi; yani iP2770, Canon\'un kendi sürücüsüyle Windows 11\'de yazdırıyor.',
        },
        source: { label: 'Canon Asia (official driver page)', url: 'https://asia.canon/en/support/0100460201?model=4103B' },
        reported: '2021-10',
      },
      {
        system: 'macos', status: 'works',
        summary: {
          en: "Canon's macOS compatibility list says the iP2770/iP2772 is supported on macOS 14 Sonoma, 15 Sequoia and 26 Tahoe once Canon's CUPS printer driver is installed.",
          de: 'Laut Canons macOS-Kompatibilitätsliste wird der iP2770/iP2772 unter macOS 14 Sonoma, 15 Sequoia und 26 Tahoe unterstützt, sobald Canons CUPS-Druckertreiber installiert ist.',
          fr: "Selon la liste de compatibilité macOS de Canon, l'iP2770/iP2772 est prise en charge sous macOS 14 Sonoma, 15 Sequoia et 26 Tahoe une fois le pilote d'imprimante CUPS de Canon installé.",
          es: 'Según la lista de compatibilidad con macOS de Canon, la iP2770/iP2772 es compatible con macOS 14 Sonoma, 15 Sequoia y 26 Tahoe una vez instalado el controlador de impresora CUPS de Canon.',
          it: "Secondo l'elenco di compatibilità macOS di Canon, la iP2770/iP2772 è supportata su macOS 14 Sonoma, 15 Sequoia e 26 Tahoe dopo aver installato il driver di stampa CUPS di Canon.",
          ja: 'Canon の macOS 対応表によると、iP2770/iP2772 は Canon の CUPS プリンタードライバーをインストールすれば macOS 14 Sonoma、15 Sequoia、26 Tahoe に対応しています。',
          nl: 'Volgens Canons macOS-compatibiliteitslijst wordt de iP2770/iP2772 ondersteund op macOS 14 Sonoma, 15 Sequoia en 26 Tahoe zodra Canons CUPS-printerdriver is geïnstalleerd.',
          pt: 'Segundo a lista de compatibilidade com macOS da Canon, a iP2770/iP2772 é suportada no macOS 14 Sonoma, 15 Sequoia e 26 Tahoe depois de instalar o driver de impressora CUPS da Canon.',
          tr: 'Canon\'un macOS uyumluluk listesine göre iP2770/iP2772, Canon\'un CUPS yazıcı sürücüsü kurulduğunda macOS 14 Sonoma, 15 Sequoia ve 26 Tahoe\'da destekleniyor.',
        },
        source: { label: 'Canon Asia (macOS compatibility list)', url: 'https://asia.canon/en/support/mac-os-compatibility-list-for-inkjet-printer-scanner/notice?page=1' },
        reported: '2026-01',
      },
    ],
  },
];

export const run20261211fExtra: Record<string, Report[]> = {
  'hp-envy-4500': [
    {
      system: 'windows-11', status: 'works',
      summary: {
        en: "An ENVY 4500 that stopped printing after a Windows 11 upgrade is still supported there; the accepted answer is a clean reinstall of HP's full driver package.",
        de: 'Ein ENVY 4500, der nach dem Upgrade auf Windows 11 nicht mehr druckte, wird dort weiterhin unterstützt; die akzeptierte Lösung ist eine saubere Neuinstallation von HPs vollständigem Treiberpaket.',
        fr: "Une ENVY 4500 qui n'imprimait plus après la mise à niveau vers Windows 11 y reste prise en charge ; la solution acceptée est une réinstallation propre du pack complet de pilotes HP.",
        es: 'Una ENVY 4500 que dejó de imprimir tras actualizar a Windows 11 sigue siendo compatible; la solución aceptada es reinstalar desde cero el paquete completo de controladores de HP.',
        it: "Una ENVY 4500 che non stampava più dopo l'aggiornamento a Windows 11 è ancora supportata; la soluzione accettata è una reinstallazione pulita del pacchetto driver completo di HP.",
        ja: 'Windows 11 へのアップグレード後に印刷できなくなった ENVY 4500 は引き続き対応しており、解決策として採用されたのは HP のフル機能ドライバーパッケージのクリーンな再インストールです。',
        nl: 'Een ENVY 4500 die na de upgrade naar Windows 11 niet meer printte, wordt daar nog steeds ondersteund; de geaccepteerde oplossing is een schone herinstallatie van HPs volledige driverpakket.',
        pt: 'Uma ENVY 4500 que parou de imprimir após a atualização para o Windows 11 continua suportada; a solução aceita é reinstalar do zero o pacote completo de drivers da HP.',
        tr: 'Windows 11 yükseltmesinden sonra yazdırmayı bırakan ENVY 4500 bu sürümde hâlâ destekleniyor; kabul edilen çözüm, HP\'nin tam sürücü paketini temiz şekilde yeniden kurmak.',
      },
      steps: {
        en: ['Uninstall any HP printer software, remove the printer from the printer list and restart.', "From HP's support site, get HP Easy Start (choose the full software and drivers) or the full driver package.", 'Turn off any VPN and leave the USB cable unplugged until the installer asks for it; run the installer as administrator and restart.', 'In Settings, turn off "Let Windows manage my default printer" and set the ENVY 4500 as default.'],
        de: ['Deinstalliere alle HP-Druckersoftware, entferne den Drucker aus der Druckerliste und starte neu.', 'Lade von HPs Support-Seite HP Easy Start (vollständige Software und Treiber wählen) oder das vollständige Treiberpaket.', 'Schalte ein VPN aus und stecke das USB-Kabel erst ein, wenn der Installer danach fragt; führe ihn als Administrator aus und starte neu.', 'Schalte in den Einstellungen „Windows verwaltet Standarddrucker“ aus und lege den ENVY 4500 als Standard fest.'],
        fr: ["Désinstallez tout logiciel d'imprimante HP, supprimez l'imprimante de la liste et redémarrez.", "Sur le site d'assistance HP, prenez HP Easy Start (logiciel et pilotes complets) ou le pack complet de pilotes.", "Désactivez tout VPN et ne branchez le câble USB que lorsque l'installateur le demande ; lancez-le en tant qu'administrateur puis redémarrez.", "Dans Paramètres, désactivez « Autoriser Windows à gérer mon imprimante par défaut » et définissez l'ENVY 4500 par défaut."],
        es: ['Desinstala todo el software de impresora de HP, quita la impresora de la lista y reinicia.', 'Desde el sitio de soporte de HP, descarga HP Easy Start (elige software y controladores completos) o el paquete completo de controladores.', 'Desactiva cualquier VPN y no conectes el cable USB hasta que el instalador lo pida; ejecútalo como administrador y reinicia.', 'En Configuración, desactiva «Permitir que Windows administre mi impresora predeterminada» y pon la ENVY 4500 como predeterminada.'],
        it: ['Disinstalla tutto il software stampante HP, rimuovi la stampante dall\'elenco e riavvia.', 'Dal sito di supporto HP scarica HP Easy Start (scegli software e driver completi) o il pacchetto driver completo.', 'Disattiva eventuali VPN e collega il cavo USB solo quando l\'installer lo chiede; eseguilo come amministratore e riavvia.', 'In Impostazioni disattiva «Consenti a Windows di gestire la stampante predefinita» e imposta la ENVY 4500 come predefinita.'],
        ja: ['HP のプリンターソフトウェアをすべてアンインストールし、プリンター一覧からプリンターを削除して再起動します。', 'HP のサポートサイトから HP Easy Start（フル機能のソフトウェアとドライバーを選択）またはフル機能ドライバーパッケージを入手します。', 'VPN をオフにし、USB ケーブルはインストーラーに求められるまで接続しません。インストーラーを管理者として実行し、再起動します。', '設定で「Windows で通常使うプリンターを管理する」をオフにし、ENVY 4500 を通常使うプリンターに設定します。'],
        nl: ['Verwijder alle HP-printersoftware, haal de printer uit de printerlijst en start opnieuw op.', 'Haal via HPs supportsite HP Easy Start (kies volledige software en drivers) of het volledige driverpakket op.', 'Zet een eventuele VPN uit en sluit de USB-kabel pas aan als het installatieprogramma erom vraagt; voer het uit als administrator en start opnieuw op.', 'Zet in Instellingen "Windows mijn standaardprinter laten beheren" uit en stel de ENVY 4500 in als standaard.'],
        pt: ['Desinstale todo software de impressora HP, remova a impressora da lista e reinicie.', 'No site de suporte da HP, baixe o HP Easy Start (escolha software e drivers completos) ou o pacote completo de drivers.', 'Desligue qualquer VPN e só conecte o cabo USB quando o instalador pedir; execute-o como administrador e reinicie.', 'Em Configurações, desative "Permitir que o Windows gerencie minha impressora padrão" e defina a ENVY 4500 como padrão.'],
        tr: ['Tüm HP yazıcı yazılımlarını kaldır, yazıcıyı yazıcı listesinden sil ve yeniden başlat.', 'HP destek sitesinden HP Easy Start\'ı (tam yazılım ve sürücüleri seç) veya tam sürücü paketini indir.', 'Varsa VPN\'i kapat ve USB kablosunu kurulum isteyene kadar takma; kurulumu yönetici olarak çalıştır ve yeniden başlat.', 'Ayarlar\'da "Windows\'un varsayılan yazıcımı yönetmesine izin ver" seçeneğini kapat ve ENVY 4500\'ü varsayılan yap.'],
      },
      source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Envy-4500-not-working-with-Windows-11/m-p/8532530' },
      reported: '2022-11',
    },
    {
      system: 'macos', status: 'partial',
      summary: {
        en: 'On macOS Sonoma the ENVY 4500 still prints, but HP has no scan software for it on that macOS version; an HP employee could only suggest trying HP Easy Scan from the App Store.',
        de: 'Unter macOS Sonoma druckt der ENVY 4500 weiterhin, aber HP hat für diese macOS-Version keine Scan-Software; ein HP-Mitarbeiter konnte nur vorschlagen, HP Easy Scan aus dem App Store zu probieren.',
        fr: "Sous macOS Sonoma, l'ENVY 4500 imprime toujours, mais HP ne propose pas de logiciel de numérisation pour cette version ; un employé HP a seulement suggéré d'essayer HP Easy Scan depuis l'App Store.",
        es: 'En macOS Sonoma la ENVY 4500 sigue imprimiendo, pero HP no tiene software de escaneo para esa versión; un empleado de HP solo pudo sugerir probar HP Easy Scan de la App Store.',
        it: "Su macOS Sonoma la ENVY 4500 stampa ancora, ma HP non ha software di scansione per quella versione; un dipendente HP ha potuto solo suggerire di provare HP Easy Scan dall'App Store.",
        ja: 'macOS Sonoma では ENVY 4500 の印刷はできますが、HP はこのバージョン向けのスキャンソフトを提供しておらず、HP の社員は App Store の HP Easy Scan を試すよう提案するにとどまりました。',
        nl: 'Op macOS Sonoma print de ENVY 4500 nog, maar HP heeft voor die macOS-versie geen scansoftware; een HP-medewerker kon alleen voorstellen HP Easy Scan uit de App Store te proberen.',
        pt: 'No macOS Sonoma a ENVY 4500 ainda imprime, mas a HP não tem software de digitalização para essa versão; um funcionário da HP só pôde sugerir testar o HP Easy Scan da App Store.',
        tr: 'macOS Sonoma\'da ENVY 4500 hâlâ yazdırıyor ama HP bu macOS sürümü için tarama yazılımı sunmuyor; bir HP çalışanı yalnızca App Store\'daki HP Easy Scan\'i denemeyi önerebildi.',
      },
      source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Notebook-Software-and-How-To-Questions/HP-Envy-4500-scan-for-Mac/m-p/8895300' },
      reported: '2023-10',
    },
  ],
  'hp-laserjet-pro-mfp-m125nw': [
    {
      system: 'windows-11', status: 'works',
      summary: {
        en: "An HP support agent confirmed that the LaserJet Pro MFP M125/M126 series installs and runs on Windows 11 using HP's Full Feature Software for Windows 11.",
        de: 'Ein HP-Supportmitarbeiter bestätigte, dass die LaserJet Pro MFP M125/M126-Serie mit HPs Full Feature Software für Windows 11 unter Windows 11 installiert werden kann und läuft.',
        fr: "Un agent du support HP a confirmé que la série LaserJet Pro MFP M125/M126 s'installe et fonctionne sous Windows 11 avec le logiciel complet (Full Feature Software) d'HP pour Windows 11.",
        es: 'Un agente de soporte de HP confirmó que la serie LaserJet Pro MFP M125/M126 se instala y funciona en Windows 11 con el software completo (Full Feature Software) de HP para Windows 11.',
        it: 'Un operatore del supporto HP ha confermato che la serie LaserJet Pro MFP M125/M126 si installa e funziona su Windows 11 con il Full Feature Software di HP per Windows 11.',
        ja: 'HP のサポート担当者が、LaserJet Pro MFP M125/M126 シリーズは Windows 11 用の HP フル機能ソフトウェアで Windows 11 にインストールして使えると確認しました。',
        nl: 'Een HP-supportmedewerker bevestigde dat de LaserJet Pro MFP M125/M126-serie met HPs Full Feature Software voor Windows 11 op Windows 11 te installeren is en werkt.',
        pt: 'Um agente de suporte da HP confirmou que a série LaserJet Pro MFP M125/M126 instala e funciona no Windows 11 com o software completo (Full Feature Software) da HP para Windows 11.',
        tr: 'Bir HP destek görevlisi, LaserJet Pro MFP M125/M126 serisinin HP\'nin Windows 11 için Full Feature Software paketiyle Windows 11\'de kurulup çalıştığını doğruladı.',
      },
      source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Software-for-Windows-11-Home/m-p/9107844' },
      reported: '2024-06',
    },
  ],
  'hp-scanjet-g4050': [
    {
      system: 'windows-11', status: 'partial',
      summary: {
        en: "HP lists the ScanJet G4050 as not supported on Windows 11, but one owner got basic scanning working through Windows' own scanner support without any HP software.",
        de: 'HP führt den ScanJet G4050 als nicht unterstützt unter Windows 11, aber ein Besitzer bekam einfaches Scannen über die Windows-eigene Scannerunterstützung ganz ohne HP-Software zum Laufen.',
        fr: "HP indique que le ScanJet G4050 n'est pas pris en charge sous Windows 11, mais un propriétaire a obtenu une numérisation de base via la prise en charge des scanners intégrée à Windows, sans logiciel HP.",
        es: 'HP indica que el ScanJet G4050 no es compatible con Windows 11, pero un propietario consiguió escaneo básico con el soporte de escáneres propio de Windows, sin software de HP.',
        it: 'HP indica lo ScanJet G4050 come non supportato su Windows 11, ma un proprietario ha ottenuto la scansione di base tramite il supporto scanner integrato di Windows, senza software HP.',
        ja: 'HP は ScanJet G4050 を Windows 11 非対応としていますが、あるユーザーは HP のソフトを使わず、Windows 標準のスキャナー機能で基本的なスキャンができるようになりました。',
        nl: 'HP noemt de ScanJet G4050 niet ondersteund op Windows 11, maar een eigenaar kreeg eenvoudig scannen werkend via de ingebouwde scannerondersteuning van Windows, zonder HP-software.',
        pt: 'A HP lista o ScanJet G4050 como não suportado no Windows 11, mas um dono conseguiu digitalização básica pelo suporte a scanners do próprio Windows, sem software da HP.',
        tr: 'HP, ScanJet G4050\'yi Windows 11\'de desteklenmiyor olarak gösteriyor; ancak bir sahibi hiçbir HP yazılımı kullanmadan Windows\'un kendi tarayıcı desteğiyle temel taramayı çalıştırdı.',
      },
      steps: {
        en: ['Connect the scanner and open Devices and Printers (Control Panel).', "Open the G4050's device page.", 'Click its Scan button; the poster confirmed the scanner started working this way.'],
        de: ['Schließe den Scanner an und öffne „Geräte und Drucker“ (Systemsteuerung).', 'Öffne die Geräteseite des G4050.', 'Klicke dort auf „Scannen“; der Verfasser bestätigte, dass der Scanner so funktionierte.'],
        fr: ['Branchez le scanner et ouvrez « Périphériques et imprimantes » (Panneau de configuration).', 'Ouvrez la page du périphérique G4050.', "Cliquez sur son bouton Numériser ; l'auteur a confirmé que le scanner a fonctionné ainsi."],
        es: ['Conecta el escáner y abre «Dispositivos e impresoras» (Panel de control).', 'Abre la página del dispositivo G4050.', 'Pulsa su botón Escanear; el autor confirmó que así el escáner empezó a funcionar.'],
        it: ['Collega lo scanner e apri «Dispositivi e stampanti» (Pannello di controllo).', 'Apri la pagina del dispositivo G4050.', "Fai clic sul pulsante Scansione; l'autore ha confermato che così lo scanner ha funzionato."],
        ja: ['スキャナーを接続し、コントロールパネルの「デバイスとプリンター」を開きます。', 'G4050 のデバイスページを開きます。', '「スキャン」ボタンをクリックします。投稿者はこれでスキャナーが動いたと確認しています。'],
        nl: ['Sluit de scanner aan en open "Apparaten en printers" (Configuratiescherm).', 'Open de apparaatpagina van de G4050.', 'Klik op de knop Scannen; de schrijver bevestigde dat de scanner zo werkte.'],
        pt: ['Conecte o scanner e abra "Dispositivos e Impressoras" (Painel de Controle).', 'Abra a página do dispositivo G4050.', 'Clique no botão Digitalizar; o autor confirmou que assim o scanner funcionou.'],
        tr: ['Tarayıcıyı bağla ve Denetim Masası\'ndan "Aygıtlar ve Yazıcılar"ı aç.', 'G4050\'nin aygıt sayfasını aç.', 'Tara düğmesine tıkla; yazan kişi tarayıcının bu şekilde çalıştığını doğruladı.'],
      },
      source: { label: 'ElevenForum', url: 'https://www.elevenforum.com/t/how-to-install-hp-scanjet-g4050-on-windows-11.5658' },
      reported: '2022-04',
    },
  ],
  'hp-laserjet-p2015': [
    {
      system: 'windows-11', status: 'workaround',
      summary: {
        en: "The P2015 gets no new drivers, and on Windows 11 25H2 the PostScript universal driver hung on large jobs and printed some characters as '?'; HP's Universal Print Driver PCL 6 version 6.3.0.21179 printed correctly in every test.",
        de: 'Für den P2015 gibt es keine neuen Treiber, und unter Windows 11 25H2 blieb der PostScript-Universaltreiber bei großen Aufträgen hängen und druckte manche Zeichen als „?“; HPs Universal Print Driver PCL 6 Version 6.3.0.21179 druckte in allen Tests korrekt.',
        fr: "La P2015 ne reçoit plus de nouveaux pilotes, et sous Windows 11 25H2 le pilote universel PostScript bloquait sur les gros travaux et imprimait certains caractères en « ? » ; le pilote universel HP PCL 6 version 6.3.0.21179 a imprimé correctement à chaque test.",
        es: 'La P2015 ya no recibe controladores nuevos, y en Windows 11 25H2 el controlador universal PostScript se colgaba con trabajos grandes e imprimía algunos caracteres como «?»; el controlador universal de HP PCL 6 versión 6.3.0.21179 imprimió bien en todas las pruebas.',
        it: 'La P2015 non riceve nuovi driver e su Windows 11 25H2 il driver universale PostScript si bloccava con lavori grandi e stampava alcuni caratteri come «?»; il driver universale HP PCL 6 versione 6.3.0.21179 ha stampato correttamente in ogni prova.',
        ja: 'P2015 には新しいドライバーが出ておらず、Windows 11 25H2 では PostScript ユニバーサルドライバーが大きなジョブで止まり、一部の文字が「?」で印刷されました。HP ユニバーサルプリントドライバー PCL 6 バージョン 6.3.0.21179 はすべてのテストで正しく印刷できました。',
        nl: 'De P2015 krijgt geen nieuwe drivers, en onder Windows 11 25H2 liep de universele PostScript-driver vast bij grote opdrachten en drukte sommige tekens af als "?"; HPs Universal Print Driver PCL 6 versie 6.3.0.21179 printte in alle tests correct.',
        pt: 'A P2015 não recebe novos drivers e, no Windows 11 25H2, o driver universal PostScript travava em trabalhos grandes e imprimia alguns caracteres como "?"; o driver universal da HP PCL 6 versão 6.3.0.21179 imprimiu corretamente em todos os testes.',
        tr: 'P2015 için yeni sürücü çıkmıyor; Windows 11 25H2\'de PostScript evrensel sürücüsü büyük işlerde takıldı ve bazı karakterleri "?" olarak yazdırdı; HP Universal Print Driver PCL 6 sürüm 6.3.0.21179 ise tüm testlerde doğru yazdırdı.',
      },
      steps: {
        en: ["Download HP's Universal Print Driver (UPD) PCL 6, version 6.3.0.21179, from HP's support site.", 'Install it and select it for the P2015 instead of the PostScript universal driver Windows picked.', 'Print a large test document to confirm it no longer hangs.'],
        de: ['Lade HPs Universal Print Driver (UPD) PCL 6, Version 6.3.0.21179, von HPs Support-Seite herunter.', 'Installiere ihn und wähle ihn für den P2015 statt des PostScript-Universaltreibers, den Windows gewählt hat.', 'Drucke ein großes Testdokument, um zu prüfen, dass nichts mehr hängt.'],
        fr: ["Téléchargez le pilote universel HP (UPD) PCL 6, version 6.3.0.21179, sur le site d'assistance HP.", "Installez-le et choisissez-le pour la P2015 à la place du pilote universel PostScript choisi par Windows.", "Imprimez un gros document de test pour vérifier qu'il ne bloque plus."],
        es: ['Descarga el controlador universal de HP (UPD) PCL 6, versión 6.3.0.21179, desde el sitio de soporte de HP.', 'Instálalo y selecciónalo para la P2015 en lugar del controlador universal PostScript que eligió Windows.', 'Imprime un documento de prueba grande para comprobar que ya no se cuelga.'],
        it: ['Scarica il driver universale HP (UPD) PCL 6, versione 6.3.0.21179, dal sito di supporto HP.', 'Installalo e sceglilo per la P2015 al posto del driver universale PostScript scelto da Windows.', 'Stampa un documento di prova grande per verificare che non si blocchi più.'],
        ja: ['HP のサポートサイトから HP ユニバーサルプリントドライバー（UPD）PCL 6 バージョン 6.3.0.21179 をダウンロードします。', 'インストールし、Windows が選んだ PostScript ユニバーサルドライバーの代わりに P2015 用として選択します。', '大きなテスト文書を印刷し、止まらなくなったことを確認します。'],
        nl: ['Download HPs Universal Print Driver (UPD) PCL 6, versie 6.3.0.21179, van HPs supportsite.', 'Installeer hem en kies hem voor de P2015 in plaats van de universele PostScript-driver die Windows koos.', 'Druk een groot testdocument af om te controleren dat het niet meer vastloopt.'],
        pt: ['Baixe o driver universal da HP (UPD) PCL 6, versão 6.3.0.21179, no site de suporte da HP.', 'Instale-o e selecione-o para a P2015 em vez do driver universal PostScript escolhido pelo Windows.', 'Imprima um documento de teste grande para confirmar que não trava mais.'],
        tr: ['HP destek sitesinden HP Universal Print Driver (UPD) PCL 6 sürüm 6.3.0.21179\'u indir.', 'Kur ve P2015 için Windows\'un seçtiği PostScript evrensel sürücüsü yerine bunu seç.', 'Takılmadığını doğrulamak için büyük bir test belgesi yazdır.'],
      },
      source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/LaserJet-Printing/PCL-XL-errors-with-new-UPD-drivers-on-LaserJet-P2015dn/m-p/9608728' },
    },
  ],
  'hp-laserjet-pro-cp1025nw': [
    {
      system: 'macos', status: 'broken',
      summary: {
        en: "HP support says CP1025nw drivers only go up to macOS 12; on macOS Ventura the Mac's built-in setup still demanded a CP1025nw driver and no working fix was found.",
        de: 'Laut HP-Support gibt es CP1025nw-Treiber nur bis macOS 12; unter macOS Ventura verlangte die eingebaute Einrichtung des Mac weiterhin einen CP1025nw-Treiber, eine funktionierende Lösung fand sich nicht.',
        fr: "Selon le support HP, les pilotes de la CP1025nw s'arrêtent à macOS 12 ; sous macOS Ventura, la configuration intégrée du Mac réclamait toujours un pilote CP1025nw et aucune solution n'a fonctionné.",
        es: 'Según el soporte de HP, los controladores de la CP1025nw solo llegan hasta macOS 12; en macOS Ventura la configuración integrada del Mac seguía pidiendo un controlador de la CP1025nw y no se encontró solución.',
        it: 'Secondo il supporto HP i driver della CP1025nw arrivano solo fino a macOS 12; su macOS Ventura la configurazione integrata del Mac chiedeva ancora un driver CP1025nw e non si è trovata una soluzione funzionante.',
        ja: 'HP サポートによると CP1025nw のドライバーは macOS 12 までで、macOS Ventura では Mac 標準のセットアップでも CP1025nw 用ドライバーを要求され、有効な解決策は見つかりませんでした。',
        nl: 'Volgens HP-support zijn er CP1025nw-drivers tot en met macOS 12; op macOS Ventura vroeg de ingebouwde Mac-installatie nog steeds om een CP1025nw-driver en werd geen werkende oplossing gevonden.',
        pt: 'Segundo o suporte da HP, os drivers da CP1025nw só vão até o macOS 12; no macOS Ventura a configuração nativa do Mac continuava pedindo um driver da CP1025nw e nenhuma solução funcionou.',
        tr: 'HP desteğine göre CP1025nw sürücüleri yalnızca macOS 12\'ye kadar var; macOS Ventura\'da Mac\'in yerleşik kurulumu yine de CP1025nw sürücüsü istedi ve çalışan bir çözüm bulunamadı.',
      },
      source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Cannot-setup-LasterJet-CP1025nw-printer-on-MacOS-Ventura-13/td-p/8525080' },
      reported: '2022-10',
    },
  ],
  'brother-dcp-l2540dw': [
    {
      system: 'windows-11', status: 'works',
      summary: {
        en: "Brother's supported-OS page for the DCP-L2540DW lists Windows 11, and Brother offers a Windows 11 printer and scanner driver for it.",
        de: 'Brothers Seite der unterstützten Betriebssysteme für den DCP-L2540DW nennt Windows 11, und Brother bietet dafür einen Drucker- und Scannertreiber für Windows 11 an.',
        fr: "La page des systèmes pris en charge de Brother pour la DCP-L2540DW mentionne Windows 11, et Brother propose un pilote d'imprimante et de scanner pour Windows 11.",
        es: 'La página de sistemas compatibles de Brother para la DCP-L2540DW incluye Windows 11, y Brother ofrece un controlador de impresora y escáner para Windows 11.',
        it: 'La pagina dei sistemi supportati di Brother per la DCP-L2540DW include Windows 11, e Brother offre un driver di stampa e scansione per Windows 11.',
        ja: 'Brother の DCP-L2540DW 対応 OS ページには Windows 11 が記載されており、Windows 11 用のプリンター・スキャナードライバーが提供されています。',
        nl: 'Brothers pagina met ondersteunde besturingssystemen voor de DCP-L2540DW noemt Windows 11, en Brother biedt er een printer- en scannerdriver voor Windows 11 voor.',
        pt: 'A página de sistemas suportados da Brother para a DCP-L2540DW inclui o Windows 11, e a Brother oferece driver de impressora e scanner para Windows 11.',
        tr: 'Brother\'ın DCP-L2540DW için desteklenen işletim sistemleri sayfasında Windows 11 yer alıyor ve Brother bunun için Windows 11 yazıcı ve tarayıcı sürücüsü sunuyor.',
      },
      source: { label: 'Brother (supported OS list)', url: 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=dcpl2540dw_us_as' },
    },
    {
      system: 'macos', status: 'works',
      summary: {
        en: "Brother still lists current macOS releases for the DCP-L2540DW, up to macOS 26, so it is officially supported on recent Macs (Brother notes some features can vary by OS).",
        de: 'Brother führt für den DCP-L2540DW weiterhin aktuelle macOS-Versionen bis macOS 26, er wird auf aktuellen Macs also offiziell unterstützt (laut Brother können einzelne Funktionen je nach System abweichen).',
        fr: "Brother liste toujours les versions récentes de macOS pour la DCP-L2540DW, jusqu'à macOS 26 : elle est donc officiellement prise en charge sur les Mac récents (Brother précise que certaines fonctions peuvent varier selon le système).",
        es: 'Brother sigue incluyendo versiones actuales de macOS para la DCP-L2540DW, hasta macOS 26, así que es compatible oficialmente con Mac recientes (Brother avisa de que algunas funciones pueden variar según el sistema).',
        it: 'Brother elenca ancora le versioni recenti di macOS per la DCP-L2540DW, fino a macOS 26, quindi è supportata ufficialmente sui Mac recenti (Brother avverte che alcune funzioni possono variare in base al sistema).',
        ja: 'Brother は DCP-L2540DW の対応 OS として macOS 26 までの最新 macOS を掲載しており、最近の Mac で公式に対応しています（機能は OS によって異なる場合があると注記されています）。',
        nl: 'Brother vermeldt voor de DCP-L2540DW nog steeds actuele macOS-versies tot macOS 26, dus hij wordt officieel ondersteund op recente Macs (volgens Brother kunnen sommige functies per systeem verschillen).',
        pt: 'A Brother ainda lista versões atuais do macOS para a DCP-L2540DW, até o macOS 26, então ela é oficialmente suportada em Macs recentes (a Brother avisa que algumas funções podem variar conforme o sistema).',
        tr: 'Brother, DCP-L2540DW için macOS 26\'ya kadar güncel macOS sürümlerini listelemeye devam ediyor; yani yeni Mac\'lerde resmi olarak destekleniyor (Brother bazı özelliklerin sisteme göre değişebileceğini belirtiyor).',
      },
      source: { label: 'Brother (supported OS list)', url: 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=dcpl2540dw_us_as' },
    },
  ],
  'brother-mfc-l2710dw': [
    {
      system: 'macos', status: 'works',
      summary: {
        en: "The MFC-L2710DW is on Brother's supported-OS list for every recent macOS, from macOS 13 up to macOS 27, as well as Windows 11.",
        de: 'Der MFC-L2710DW steht auf Brothers Liste der unterstützten Systeme für alle aktuellen macOS-Versionen von macOS 13 bis macOS 27 sowie für Windows 11.',
        fr: 'La MFC-L2710DW figure dans la liste des systèmes pris en charge de Brother pour toutes les versions récentes de macOS, de macOS 13 à macOS 27, ainsi que pour Windows 11.',
        es: 'La MFC-L2710DW aparece en la lista de sistemas compatibles de Brother para todas las versiones recientes de macOS, desde macOS 13 hasta macOS 27, además de Windows 11.',
        it: 'La MFC-L2710DW è nell\'elenco dei sistemi supportati di Brother per tutte le versioni recenti di macOS, da macOS 13 a macOS 27, oltre che per Windows 11.',
        ja: 'MFC-L2710DW は Brother の対応 OS 一覧で、macOS 13 から macOS 27 までの最近の macOS と Windows 11 に対応しています。',
        nl: 'De MFC-L2710DW staat op Brothers lijst met ondersteunde systemen voor alle recente macOS-versies, van macOS 13 tot macOS 27, en ook voor Windows 11.',
        pt: 'A MFC-L2710DW está na lista de sistemas suportados da Brother para todas as versões recentes do macOS, do macOS 13 ao macOS 27, além do Windows 11.',
        tr: 'MFC-L2710DW, Brother\'ın desteklenen işletim sistemleri listesinde macOS 13\'ten macOS 27\'ye kadar tüm güncel macOS sürümleri ve Windows 11 için yer alıyor.',
      },
      source: { label: 'Brother (supported OS list)', url: 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=mfcl2710dw_us_eu_as' },
    },
  ],
  'brother-dcp-7065dn': [
    {
      system: 'windows-11', status: 'works',
      summary: {
        en: 'Despite its age, the DCP-7065DN is still on Brother\'s official supported-OS list for Windows 11.',
        de: 'Trotz seines Alters steht der DCP-7065DN auf Brothers offizieller Liste weiterhin als Windows-11-kompatibel.',
        fr: 'Malgré son âge, la DCP-7065DN figure toujours dans la liste officielle de Brother comme compatible Windows 11.',
        es: 'Pese a su antigüedad, la DCP-7065DN sigue en la lista oficial de Brother como compatible con Windows 11.',
        it: 'Nonostante l\'età, la DCP-7065DN è ancora nell\'elenco ufficiale di Brother come compatibile con Windows 11.',
        ja: '古い機種ですが、DCP-7065DN は Brother の公式対応 OS 一覧で引き続き Windows 11 対応とされています。',
        nl: 'Ondanks zijn leeftijd staat de DCP-7065DN nog steeds op Brothers officiële lijst als compatibel met Windows 11.',
        pt: 'Apesar da idade, a DCP-7065DN continua na lista oficial da Brother como compatível com o Windows 11.',
        tr: 'Yaşına rağmen DCP-7065DN, Brother\'ın resmi listesinde hâlâ Windows 11 uyumlu olarak yer alıyor.',
      },
      source: { label: 'Brother (supported OS list)', url: 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=dcp7065dn_all' },
    },
    {
      system: 'macos', status: 'broken',
      summary: {
        en: "Brother's Mac support for the DCP-7065DN ends at macOS 10.15 Catalina; no Brother driver exists for macOS 11 Big Sur or anything newer.",
        de: 'Brothers Mac-Unterstützung für den DCP-7065DN endet bei macOS 10.15 Catalina; für macOS 11 Big Sur und neuer gibt es keinen Brother-Treiber.',
        fr: "La prise en charge Mac de Brother pour la DCP-7065DN s'arrête à macOS 10.15 Catalina ; il n'existe aucun pilote Brother pour macOS 11 Big Sur ou plus récent.",
        es: 'El soporte de Brother para Mac de la DCP-7065DN termina en macOS 10.15 Catalina; no hay controlador de Brother para macOS 11 Big Sur ni versiones posteriores.',
        it: 'Il supporto Mac di Brother per la DCP-7065DN si ferma a macOS 10.15 Catalina; non esiste un driver Brother per macOS 11 Big Sur o successivi.',
        ja: 'Brother の DCP-7065DN 向け Mac サポートは macOS 10.15 Catalina までで、macOS 11 Big Sur 以降用の Brother ドライバーはありません。',
        nl: 'Brothers Mac-ondersteuning voor de DCP-7065DN stopt bij macOS 10.15 Catalina; voor macOS 11 Big Sur en nieuwer bestaat geen Brother-driver.',
        pt: 'O suporte da Brother para Mac da DCP-7065DN termina no macOS 10.15 Catalina; não há driver da Brother para o macOS 11 Big Sur ou mais recentes.',
        tr: 'Brother\'ın DCP-7065DN için Mac desteği macOS 10.15 Catalina\'da bitiyor; macOS 11 Big Sur ve sonrası için Brother sürücüsü yok.',
      },
      source: { label: 'Brother (supported OS list)', url: 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=dcp7065dn_all' },
    },
  ],
  'brother-mfc-7360n': [
    {
      system: 'macos', status: 'broken',
      summary: {
        en: "The newest Mac system Brother lists for the MFC-7360N is macOS 10.15, so there is no official driver for macOS 11 or later.",
        de: 'Das neueste Mac-System, das Brother für den MFC-7360N nennt, ist macOS 10.15; für macOS 11 und neuer gibt es also keinen offiziellen Treiber.',
        fr: "Le système Mac le plus récent que Brother indique pour la MFC-7360N est macOS 10.15 : il n'y a donc pas de pilote officiel pour macOS 11 ou ultérieur.",
        es: 'El sistema Mac más reciente que Brother indica para la MFC-7360N es macOS 10.15, así que no hay controlador oficial para macOS 11 o posterior.',
        it: 'Il sistema Mac più recente indicato da Brother per la MFC-7360N è macOS 10.15, quindi non c\'è un driver ufficiale per macOS 11 o successivi.',
        ja: 'Brother が MFC-7360N 用に掲載している最新の Mac OS は macOS 10.15 で、macOS 11 以降用の公式ドライバーはありません。',
        nl: 'Het nieuwste Mac-systeem dat Brother voor de MFC-7360N vermeldt is macOS 10.15, dus er is geen officiële driver voor macOS 11 of later.',
        pt: 'O sistema Mac mais recente que a Brother lista para a MFC-7360N é o macOS 10.15, então não há driver oficial para o macOS 11 ou posterior.',
        tr: 'Brother\'ın MFC-7360N için listelediği en yeni Mac sistemi macOS 10.15; yani macOS 11 ve sonrası için resmi sürücü yok.',
      },
      source: { label: 'Brother (supported OS list)', url: 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=mfc7360n_all' },
    },
  ],
  'epson-perfection-v700-photo': [epsonW11('Perfection V700 Photo')],
  'epson-perfection-v750-photo': [epsonW11('Perfection V750 Photo')],
  'epson-perfection-v800-photo': [epsonW11('Perfection V800 Photo')],
  'epson-perfection-v850-pro': [epsonW11('Perfection V850 Pro')],
};
