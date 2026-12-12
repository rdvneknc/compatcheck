// Webcams and audio interfaces. Same rules as devices.ts: every report has a real source.

import type { Device, Localized, Report } from './devices';

type Sys = Report['system'];

const SYS_NAME: Record<Sys, string> = { 'windows-11': 'Windows 11', macos: 'macOS', linux: 'Linux' };

const LOGI_SETUP = { label: 'Logitech: webcam setup and system requirements', url: 'https://www.logitech.com/en-us/discover/a/setup-webcams-and-headsets' };

/** Manufacturer lists the webcam as plug-and-play on this system (built-in USB video driver). */
function uvcOfficial(system: Sys, source: { label: string; url: string }): Report {
  const s = SYS_NAME[system];
  return {
    system, status: 'works',
    summary: {
      en: `Works on ${s} without installing anything: the manufacturer lists it as compatible, and it uses the system's built-in USB video driver.`,
      de: `Funktioniert unter ${s} ohne Installation: Der Hersteller führt sie als kompatibel, sie nutzt den eingebauten USB-Videotreiber des Systems.`,
      fr: `Fonctionne sous ${s} sans rien installer : le fabricant l'indique comme compatible et elle utilise le pilote vidéo USB intégré au système.`,
      es: `Funciona en ${s} sin instalar nada: el fabricante la indica como compatible y usa el controlador de vídeo USB integrado del sistema.`,
      it: `Funziona su ${s} senza installare nulla: il produttore la indica come compatibile e usa il driver video USB integrato nel sistema.`,
      ja: `${s} では何もインストールせずに使えます。メーカーが対応機種としており、OS 内蔵の USB ビデオドライバーで動作します。`,
      nl: `Werkt op ${s} zonder iets te installeren: de fabrikant noemt hem compatibel en hij gebruikt de ingebouwde USB-videodriver van het systeem.`,
      pt: `Funciona no ${s} sem instalar nada: o fabricante indica-a como compatível e usa o driver de vídeo USB integrado do sistema.`,
      tr: `${s} üzerinde hiçbir şey kurmadan çalışıyor: Üretici uyumlu olarak listeliyor ve sistemin yerleşik USB video sürücüsünü kullanıyor.`,
    },
    source,
  };
}

const FOCUSRITE_WIN = { label: 'Focusrite: Windows driver release notes', url: 'https://support.focusrite.com/hc/en-gb/articles/13070702714130-Focusrite-Windows-Driver-Release-Notes' };
const FOCUSRITE_MAC = { label: 'Focusrite: drivers on Mac and Windows', url: 'https://support.focusrite.com/hc/de/articles/360000706645-How-do-I-check-I-have-the-latest-driver-version' };

function focusriteWin11(gen: '1st' | '2nd'): Report {
  const g: Localized<string> = gen === '1st'
    ? { en: '1st Gen', de: '1. Generation', fr: '1re génération', es: '1.ª generación', it: '1ª generazione', ja: '第1世代', nl: '1e generatie', pt: '1.ª geração', tr: '1. nesil' }
    : { en: '2nd Gen', de: '2. Generation', fr: '2e génération', es: '2.ª generación', it: '2ª generazione', ja: '第2世代', nl: '2e generatie', pt: '2.ª geração', tr: '2. nesil' };
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Supported on Windows 11: Focusrite's current Windows driver still lists the ${g.en} Scarlett range.`,
      de: `Unter Windows 11 unterstützt: Focusrites aktueller Windows-Treiber führt die Scarlett-Reihe der ${g.de} weiterhin auf.`,
      fr: `Pris en charge sous Windows 11 : le pilote Windows actuel de Focusrite inclut toujours la gamme Scarlett ${g.fr}.`,
      es: `Compatible con Windows 11: el controlador de Windows actual de Focusrite sigue incluyendo la gama Scarlett de ${g.es}.`,
      it: `Supportata su Windows 11: l'attuale driver Windows di Focusrite include ancora la gamma Scarlett di ${g.it}.`,
      ja: `Windows 11 に対応しています。Focusrite の最新 Windows ドライバーは、現在も Scarlett ${g.ja}に対応しています。`,
      nl: `Ondersteund op Windows 11: de huidige Windows-driver van Focusrite ondersteunt de Scarlett-reeks van de ${g.nl} nog steeds.`,
      pt: `Suportada no Windows 11: o driver de Windows atual da Focusrite continua a incluir a gama Scarlett de ${g.pt}.`,
      tr: `Windows 11'de destekleniyor: Focusrite'ın güncel Windows sürücüsü ${g.tr} Scarlett serisini hâlâ destekliyor.`,
    },
    steps: {
      en: ['Download the latest "Focusrite Driver" for your model from downloads.focusrite.com.', 'Install it, restart, then pick the Scarlett in your audio software or in Windows sound settings.'],
      de: ['Lade den neuesten „Focusrite Driver“ für dein Modell von downloads.focusrite.com herunter.', 'Installiere ihn, starte neu und wähle die Scarlett in deiner Audiosoftware oder in den Windows-Soundeinstellungen.'],
      fr: ['Téléchargez le dernier « Focusrite Driver » pour votre modèle sur downloads.focusrite.com.', 'Installez-le, redémarrez, puis choisissez la Scarlett dans votre logiciel audio ou les paramètres son de Windows.'],
      es: ['Descarga el «Focusrite Driver» más reciente para tu modelo desde downloads.focusrite.com.', 'Instálalo, reinicia y elige la Scarlett en tu software de audio o en la configuración de sonido de Windows.'],
      it: ['Scarica il "Focusrite Driver" più recente per il tuo modello da downloads.focusrite.com.', 'Installalo, riavvia e scegli la Scarlett nel tuo software audio o nelle impostazioni audio di Windows.'],
      ja: ['downloads.focusrite.com からお使いの機種用の最新「Focusrite Driver」をダウンロードします。', 'インストールして再起動し、音楽ソフトまたは Windows のサウンド設定で Scarlett を選びます。'],
      nl: ['Download de nieuwste "Focusrite Driver" voor je model van downloads.focusrite.com.', 'Installeer hem, start opnieuw op en kies de Scarlett in je audiosoftware of in de geluidsinstellingen van Windows.'],
      pt: ['Transfira o "Focusrite Driver" mais recente para o seu modelo em downloads.focusrite.com.', 'Instale-o, reinicie e escolha a Scarlett no seu software de áudio ou nas definições de som do Windows.'],
      tr: ['downloads.focusrite.com adresinden modelin için en güncel "Focusrite Driver"ı indir.', 'Kur, bilgisayarı yeniden başlat ve Scarlett\'i ses programında ya da Windows ses ayarlarında seç.'],
    },
    source: FOCUSRITE_WIN,
    reported: '2026-04',
  };
}

const focusriteMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "No driver needed on a Mac: Focusrite says its USB interfaces use the Mac's built-in Core Audio driver.",
    de: 'Auf dem Mac ist kein Treiber nötig: Laut Focusrite nutzen seine USB-Interfaces den eingebauten Core-Audio-Treiber des Mac.',
    fr: "Aucun pilote n'est nécessaire sur Mac : selon Focusrite, ses interfaces USB utilisent le pilote Core Audio intégré au Mac.",
    es: 'En Mac no hace falta controlador: según Focusrite, sus interfaces USB usan el controlador Core Audio integrado del Mac.',
    it: 'Su Mac non serve alcun driver: secondo Focusrite le sue interfacce USB usano il driver Core Audio integrato nel Mac.',
    ja: 'Mac ではドライバー不要です。Focusrite によると、同社の USB インターフェースは Mac 内蔵の Core Audio ドライバーで動作します。',
    nl: 'Op een Mac is geen driver nodig: volgens Focusrite gebruiken zijn USB-interfaces de ingebouwde Core Audio-driver van de Mac.',
    pt: 'No Mac não é preciso driver: segundo a Focusrite, as suas interfaces USB usam o driver Core Audio integrado do Mac.',
    tr: "Mac'te sürücü gerekmiyor: Focusrite'a göre USB ses kartları Mac'in yerleşik Core Audio sürücüsünü kullanıyor.",
  },
  source: FOCUSRITE_MAC,
};

const AUDIO_KIND: Localized<string> = { en: 'USB audio interface', de: 'USB-Audiointerface', fr: 'Interface audio USB', es: 'Interfaz de audio USB', it: 'Interfaccia audio USB', ja: 'USB オーディオインターフェース', nl: 'USB-audio-interface', pt: 'Interface de áudio USB', tr: 'USB ses kartı' };

export const avDevices: Device[] = [
  // ---------- Webcams ----------
  {
    slug: 'logitech-c270', type: 'webcams', brand: 'Logitech', model: 'C270 HD Webcam',
    reports: [
      uvcOfficial('windows-11', LOGI_SETUP),
      {
        system: 'macos', status: 'works',
        summary: {
          en: 'Plug-and-play on macOS with the built-in USB video driver. Pan, tilt and zoom can only be changed in Logitech Camera Settings, not in other apps.',
          de: 'Unter macOS Plug-and-play mit dem eingebauten USB-Videotreiber. Schwenken, Neigen und Zoomen lassen sich nur in Logitech Camera Settings ändern, nicht in anderen Apps.',
          fr: "Plug-and-play sous macOS avec le pilote vidéo USB intégré. Le panoramique, l'inclinaison et le zoom ne se règlent que dans Logitech Camera Settings, pas dans les autres applications.",
          es: 'Plug-and-play en macOS con el controlador de vídeo USB integrado. El giro, la inclinación y el zoom solo se ajustan en Logitech Camera Settings, no en otras aplicaciones.',
          it: 'Plug-and-play su macOS con il driver video USB integrato. Panoramica, inclinazione e zoom si regolano solo in Logitech Camera Settings, non in altre app.',
          ja: 'macOS では内蔵の USB ビデオドライバーでそのまま使えます。パン・チルト・ズームは Logitech Camera Settings でのみ変更でき、他のアプリでは変更できません。',
          nl: 'Plug-and-play op macOS met de ingebouwde USB-videodriver. Pannen, kantelen en zoomen kun je alleen in Logitech Camera Settings aanpassen, niet in andere apps.',
          pt: 'Plug-and-play no macOS com o driver de vídeo USB integrado. Panorâmica, inclinação e zoom só se ajustam no Logitech Camera Settings, não noutras aplicações.',
          tr: "macOS'ta yerleşik USB video sürücüsüyle tak-çalıştır. Kaydırma, eğme ve yakınlaştırma yalnızca Logitech Camera Settings içinde değiştirilebiliyor, diğer uygulamalarda değil.",
        },
        source: { label: 'Logitech Support', url: 'https://support.logi.com/hc/en-sg/articles/1500006418262-Logitech-C270-HD-Webcam-is-not-able-to-pan-tilt-and-zoom-on-macOS' },
      },
    ],
  },
  {
    slug: 'logitech-c920', type: 'webcams', brand: 'Logitech', model: 'HD Pro Webcam C920',
    reports: [
      {
        system: 'macos', status: 'works',
        summary: {
          en: 'A user confirmed it works on macOS (tested on Catalina) and with FaceTime; the 1080p zoom offered by the Windows software is not available on the Mac.',
          de: 'Ein Nutzer bestätigt, dass sie unter macOS (getestet mit Catalina) und mit FaceTime funktioniert; den 1080p-Zoom der Windows-Software gibt es auf dem Mac nicht.',
          fr: "Un utilisateur confirme qu'elle fonctionne sous macOS (testé sur Catalina) et avec FaceTime ; le zoom 1080p du logiciel Windows n'est pas disponible sur Mac.",
          es: 'Un usuario confirma que funciona en macOS (probado en Catalina) y con FaceTime; el zoom a 1080p del software de Windows no está disponible en Mac.',
          it: 'Un utente conferma che funziona su macOS (provata su Catalina) e con FaceTime; lo zoom a 1080p del software Windows non è disponibile su Mac.',
          ja: 'macOS（Catalina で確認）と FaceTime で動作するとユーザーが確認しています。Windows 版ソフトにある 1080p でのズームは Mac では使えません。',
          nl: 'Een gebruiker bevestigt dat hij werkt op macOS (getest op Catalina) en met FaceTime; de 1080p-zoom van de Windows-software is op de Mac niet beschikbaar.',
          pt: 'Um utilizador confirma que funciona no macOS (testado no Catalina) e com o FaceTime; o zoom a 1080p do software de Windows não está disponível no Mac.',
          tr: "Bir kullanıcı macOS'ta (Catalina'da denenmiş) ve FaceTime ile çalıştığını doğruluyor; Windows yazılımındaki 1080p yakınlaştırma Mac'te yok.",
        },
        source: { label: 'Apple Support Community', url: 'https://discussions.apple.com/thread/251267623' },
        reported: '2020-04',
      },
    ],
  },
  { slug: 'logitech-c920s', type: 'webcams', brand: 'Logitech', model: 'C920S Pro HD Webcam', reports: [uvcOfficial('windows-11', LOGI_SETUP), uvcOfficial('macos', LOGI_SETUP)] },
  { slug: 'logitech-c922', type: 'webcams', brand: 'Logitech', model: 'C922 Pro Stream Webcam', reports: [uvcOfficial('windows-11', LOGI_SETUP), uvcOfficial('macos', LOGI_SETUP)] },
  {
    slug: 'logitech-quickcam-pro-9000', type: 'webcams', brand: 'Logitech', model: 'QuickCam Pro 9000',
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: 'It can stop working after a Windows 11 update (24H2); a user fixed it by removing the camera together with its old driver in Device Manager.',
          de: 'Nach einem Windows-11-Update (24H2) kann sie ausfallen; ein Nutzer hat das behoben, indem er die Kamera samt altem Treiber im Geräte-Manager entfernt hat.',
          fr: "Elle peut cesser de fonctionner après une mise à jour de Windows 11 (24H2) ; un utilisateur a réglé le problème en supprimant la caméra et son ancien pilote dans le Gestionnaire de périphériques.",
          es: 'Puede dejar de funcionar tras una actualización de Windows 11 (24H2); un usuario lo arregló quitando la cámara junto con su controlador antiguo en el Administrador de dispositivos.',
          it: "Può smettere di funzionare dopo un aggiornamento di Windows 11 (24H2); un utente l'ha risolto rimuovendo la webcam insieme al vecchio driver da Gestione dispositivi.",
          ja: 'Windows 11 の更新（24H2）後に動かなくなることがあります。デバイス マネージャーでカメラを古いドライバーごと削除して直したという報告があります。',
          nl: 'Na een Windows 11-update (24H2) kan hij stoppen met werken; een gebruiker loste het op door de camera samen met de oude driver te verwijderen in Apparaatbeheer.',
          pt: 'Pode deixar de funcionar após uma atualização do Windows 11 (24H2); um utilizador resolveu removendo a câmara juntamente com o driver antigo no Gestor de Dispositivos.',
          tr: "Windows 11 güncellemesinden (24H2) sonra çalışmayı bırakabiliyor; bir kullanıcı kamerayı eski sürücüsüyle birlikte Aygıt Yöneticisi'nden kaldırarak sorunu çözmüş.",
        },
        steps: {
          en: ['Open Device Manager.', 'Right-click each "QuickCam Pro 9000" entry, choose Uninstall device and tick the option to delete the driver.', 'Unplug the camera, plug it back in (or restart) so Windows sets it up again.'],
          de: ['Öffne den Geräte-Manager.', 'Klicke mit rechts auf jeden Eintrag „QuickCam Pro 9000“, wähle „Gerät deinstallieren“ und setze das Häkchen zum Löschen des Treibers.', 'Ziehe die Kamera ab und stecke sie wieder ein (oder starte neu), damit Windows sie neu einrichtet.'],
          fr: ['Ouvrez le Gestionnaire de périphériques.', 'Faites un clic droit sur chaque entrée « QuickCam Pro 9000 », choisissez Désinstaller et cochez la suppression du pilote.', 'Débranchez la caméra puis rebranchez-la (ou redémarrez) pour que Windows la réinstalle.'],
          es: ['Abre el Administrador de dispositivos.', 'Haz clic derecho en cada entrada «QuickCam Pro 9000», elige Desinstalar el dispositivo y marca la opción de eliminar el controlador.', 'Desconecta la cámara y vuelve a conectarla (o reinicia) para que Windows la configure de nuevo.'],
          it: ['Apri Gestione dispositivi.', 'Fai clic destro su ogni voce "QuickCam Pro 9000", scegli Disinstalla dispositivo e spunta l\'opzione per eliminare il driver.', 'Scollega la webcam e ricollegala (o riavvia) perché Windows la configuri di nuovo.'],
          ja: ['デバイス マネージャーを開きます。', '「QuickCam Pro 9000」の各項目を右クリックし、「デバイスのアンインストール」を選んでドライバー削除にチェックを入れます。', 'カメラを抜いて挿し直す（または再起動する）と、Windows が改めて設定します。'],
          nl: ['Open Apparaatbeheer.', 'Klik met rechts op elke vermelding "QuickCam Pro 9000", kies Apparaat verwijderen en vink het verwijderen van de driver aan.', 'Koppel de camera los en sluit hem opnieuw aan (of start opnieuw op) zodat Windows hem opnieuw instelt.'],
          pt: ['Abra o Gestor de Dispositivos.', 'Clique com o botão direito em cada entrada "QuickCam Pro 9000", escolha Desinstalar dispositivo e marque a opção de eliminar o driver.', 'Desligue a câmara e volte a ligá-la (ou reinicie) para o Windows a configurar de novo.'],
          tr: ["Aygıt Yöneticisi'ni aç.", 'Her "QuickCam Pro 9000" girişine sağ tıkla, "Cihazı kaldır"ı seç ve sürücüyü silme seçeneğini işaretle.', 'Kamerayı çıkarıp yeniden tak (ya da bilgisayarı yeniden başlat), Windows onu baştan kursun.'],
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/7796224' },
      },
    ],
  },
  {
    slug: 'microsoft-lifecam-hd-3000', type: 'webcams', brand: 'Microsoft', model: 'LifeCam HD-3000',
    reports: [
      {
        system: 'windows-11', status: 'works',
        summary: {
          en: 'A user reports it works fine on Windows 11 with the drivers Windows provides.',
          de: 'Ein Nutzer berichtet, dass sie unter Windows 11 mit den von Windows bereitgestellten Treibern problemlos funktioniert.',
          fr: "Un utilisateur indique qu'elle fonctionne bien sous Windows 11 avec les pilotes fournis par Windows.",
          es: 'Un usuario informa de que funciona bien en Windows 11 con los controladores que proporciona Windows.',
          it: 'Un utente riferisce che funziona bene su Windows 11 con i driver forniti da Windows.',
          ja: 'Windows が提供するドライバーで Windows 11 でも問題なく動作するというユーザー報告があります。',
          nl: 'Een gebruiker meldt dat hij prima werkt op Windows 11 met de drivers die Windows meelevert.',
          pt: 'Um utilizador relata que funciona bem no Windows 11 com os drivers fornecidos pelo Windows.',
          tr: "Bir kullanıcı, Windows'un sağladığı sürücülerle Windows 11'de sorunsuz çalıştığını bildiriyor.",
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/6546698' },
        reported: '2022-04',
      },
    ],
  },
  {
    slug: 'microsoft-lifecam-cinema', type: 'webcams', brand: 'Microsoft', model: 'LifeCam Cinema',
    reports: [
      {
        system: 'windows-11', status: 'workaround',
        summary: {
          en: 'Microsoft no longer supports it officially, but it runs on Windows 11 with the generic USB video driver; a newer driver from Windows Update can break the first-generation model.',
          de: 'Microsoft unterstützt sie offiziell nicht mehr, unter Windows 11 läuft sie aber mit dem generischen USB-Videotreiber; ein neuerer Treiber aus Windows Update kann das Modell der ersten Generation lahmlegen.',
          fr: "Microsoft ne la prend plus officiellement en charge, mais elle fonctionne sous Windows 11 avec le pilote vidéo USB générique ; un pilote plus récent de Windows Update peut bloquer le modèle de première génération.",
          es: 'Microsoft ya no la admite oficialmente, pero funciona en Windows 11 con el controlador de vídeo USB genérico; un controlador más nuevo de Windows Update puede estropear el modelo de primera generación.',
          it: 'Microsoft non la supporta più ufficialmente, ma su Windows 11 funziona con il driver video USB generico; un driver più recente di Windows Update può bloccare il modello di prima generazione.',
          ja: 'Microsoft の公式サポートは終了していますが、Windows 11 では汎用の USB ビデオドライバーで動作します。Windows Update の新しいドライバーで第1世代モデルが動かなくなることがあります。',
          nl: 'Microsoft ondersteunt hem officieel niet meer, maar op Windows 11 werkt hij met de generieke USB-videodriver; een nieuwere driver via Windows Update kan het model van de eerste generatie laten vastlopen.',
          pt: 'A Microsoft já não a suporta oficialmente, mas funciona no Windows 11 com o driver de vídeo USB genérico; um driver mais recente do Windows Update pode estragar o modelo de primeira geração.',
          tr: "Microsoft artık resmî olarak desteklemiyor ama Windows 11'de genel USB video sürücüsüyle çalışıyor; Windows Update'ten gelen daha yeni bir sürücü birinci nesil modeli bozabiliyor.",
        },
        steps: {
          en: ['Open Device Manager and find the LifeCam under Cameras.', 'Choose Update driver › Browse my computer › Let me pick from a list.', 'Select "USB Video Device" and confirm.'],
          de: ['Öffne den Geräte-Manager und suche die LifeCam unter „Kameras“.', 'Wähle „Treiber aktualisieren“ › „Auf meinem Computer suchen“ › „Aus einer Liste auswählen“.', 'Wähle „USB-Videogerät“ und bestätige.'],
          fr: ['Ouvrez le Gestionnaire de périphériques et trouvez la LifeCam sous Caméras.', 'Choisissez Mettre à jour le pilote › Parcourir mon ordinateur › Choisir parmi une liste.', 'Sélectionnez « Périphérique vidéo USB » et validez.'],
          es: ['Abre el Administrador de dispositivos y busca la LifeCam en Cámaras.', 'Elige Actualizar controlador › Buscar en mi equipo › Elegir en una lista.', 'Selecciona «Dispositivo de vídeo USB» y confirma.'],
          it: ['Apri Gestione dispositivi e trova la LifeCam sotto Fotocamere.', 'Scegli Aggiorna driver › Cerca nel computer › Scegli da un elenco.', 'Seleziona "Dispositivo video USB" e conferma.'],
          ja: ['デバイス マネージャーを開き、「カメラ」の下の LifeCam を探します。', '「ドライバーの更新」›「コンピューターを参照」›「一覧から選択」を選びます。', '「USB ビデオ デバイス」を選んで確定します。'],
          nl: ['Open Apparaatbeheer en zoek de LifeCam onder Camera\'s.', 'Kies Stuurprogramma bijwerken › Op mijn computer zoeken › Kiezen uit een lijst.', 'Selecteer "USB-videoapparaat" en bevestig.'],
          pt: ['Abra o Gestor de Dispositivos e encontre a LifeCam em Câmaras.', 'Escolha Atualizar controlador › Procurar no computador › Escolher numa lista.', 'Selecione "Dispositivo de vídeo USB" e confirme.'],
          tr: ["Aygıt Yöneticisi'ni aç ve Kameralar altında LifeCam'i bul.", '"Sürücüyü güncelleştir" › "Sürücüler için bilgisayarıma gözat" › "Listeden seçmeme izin ver" yolunu izle.', '"USB Video Aygıtı"nı seç ve onayla.'],
        },
        source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/1866469' },
      },
    ],
  },

  // ---------- Audio interfaces ----------
  { slug: 'focusrite-scarlett-2i2-1st-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 2i2 (1st Gen)', kind: AUDIO_KIND, reports: [focusriteWin11('1st'), focusriteMac] },
  { slug: 'focusrite-scarlett-2i4-1st-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 2i4 (1st Gen)', kind: AUDIO_KIND, reports: [focusriteWin11('1st'), focusriteMac] },
  { slug: 'focusrite-scarlett-solo-2nd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett Solo (2nd Gen)', kind: AUDIO_KIND, reports: [focusriteWin11('2nd'), focusriteMac] },
  { slug: 'focusrite-scarlett-2i2-2nd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 2i2 (2nd Gen)', kind: AUDIO_KIND, reports: [focusriteWin11('2nd'), focusriteMac] },
];
