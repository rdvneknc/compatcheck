// Run 2026-12-30c (depth run): new Elgato Game Capture 4K S (Elgato system requirements: Windows 11 + macOS 13) and
// Behringer UM2 (Behringer product page: Windows + Mac). Extra reports for existing pages: Linux for Focusrite
// Scarlett 2i2 / Solo / 4i4 3rd Gen and 4th Gen (Linux kernel scarlett2 mixer driver, supported-model list), Linux for
// Canon PIXMA G3010 / G3000 / MG3670 (Canon's own IJ Printer Driver for Linux 5.60 / 5.30 / 5.20), Linux for
// Logitech C310 / C525 (Ubuntu wiki webcam table), Windows 11 for HP LaserJet P1005 (HP Community accepted answer).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { behringerMac } from './devices-2026-12-21a';
import { canonIjLinux } from './devices-2026-12-30b';

const CAPTURE_KIND: Localized<string> = { en: 'HDMI-to-USB capture device', de: 'HDMI-zu-USB-Capture-Gerät', fr: "Boîtier d'acquisition HDMI vers USB", es: 'Capturadora HDMI a USB', it: 'Dispositivo di acquisizione HDMI-USB', ja: 'HDMI-USB キャプチャーデバイス', nl: 'HDMI-naar-USB-capture-apparaat', pt: 'Dispositivo de captura HDMI para USB', tr: 'HDMI-USB yakalama cihazı' };

// ---------------------------------------------------------------- Focusrite Scarlett, Linux (kernel scarlett2 driver)

const SCARLETT2_SRC = { label: 'Linux kernel source: sound/usb/mixer_scarlett2.c (supported models)', url: 'https://android.googlesource.com/kernel/common/+/refs/heads/android-mainline/sound/usb/mixer_scarlett2.c' };

function scarlettLinux(model: string): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `The Linux kernel's own Focusrite mixer driver (scarlett2) names the ${model} in its list of supported models, so on a current kernel the interface plays and records like any USB audio device and its mixer and routing controls are reachable too, for example with the community ALSA Scarlett Control Panel.`,
      de: `Der Focusrite-Mixertreiber des Linux-Kernels (scarlett2) führt das ${model} in seiner Liste unterstützter Modelle; mit einem aktuellen Kernel spielt und nimmt das Interface wie jedes USB-Audiogerät auf, und auch Mixer und Routing lassen sich steuern, etwa mit dem Community-Tool ALSA Scarlett Control Panel.`,
      fr: `Le pilote de mixage Focusrite du noyau Linux (scarlett2) cite la ${model} parmi les modèles pris en charge : avec un noyau récent, l'interface lit et enregistre comme tout périphérique audio USB, et son mixage et son routage sont aussi accessibles, par exemple avec l'outil communautaire ALSA Scarlett Control Panel.`,
      es: `El controlador de mezclador Focusrite del propio kernel de Linux (scarlett2) incluye la ${model} en su lista de modelos compatibles, así que con un kernel actual la interfaz reproduce y graba como cualquier dispositivo de audio USB y también se puede acceder a su mezclador y enrutamiento, por ejemplo con la herramienta comunitaria ALSA Scarlett Control Panel.`,
      it: `Il driver mixer Focusrite del kernel Linux (scarlett2) elenca la ${model} tra i modelli supportati: con un kernel recente l'interfaccia riproduce e registra come qualsiasi dispositivo audio USB e anche mixer e routing sono accessibili, ad esempio con lo strumento della comunità ALSA Scarlett Control Panel.`,
      ja: `Linux カーネル内蔵の Focusrite ミキサードライバー（scarlett2）は対応機種一覧に ${model} を挙げています。最近のカーネルなら一般的な USB オーディオ機器として再生・録音でき、ミキサーやルーティングもコミュニティ製の ALSA Scarlett Control Panel などで操作できます。`,
      nl: `De Focusrite-mixerdriver van de Linux-kernel zelf (scarlett2) noemt de ${model} in zijn lijst met ondersteunde modellen; met een recente kernel speelt en neemt de interface op als elk USB-audioapparaat en zijn mixer en routing zijn ook bereikbaar, bijvoorbeeld met de community-tool ALSA Scarlett Control Panel.`,
      pt: `O driver de mixer Focusrite do próprio kernel Linux (scarlett2) inclui a ${model} na lista de modelos suportados, então com um kernel atual a interface reproduz e grava como qualquer dispositivo de áudio USB e o mixer e o roteamento também ficam acessíveis, por exemplo com a ferramenta comunitária ALSA Scarlett Control Panel.`,
      tr: `Linux çekirdeğinin kendi Focusrite mikser sürücüsü (scarlett2), ${model} modelini desteklenen modeller listesinde sayıyor; güncel bir çekirdekte arayüz her USB ses aygıtı gibi çalıp kayıt yapıyor, mikser ve yönlendirme ayarlarına da örneğin topluluk aracı ALSA Scarlett Control Panel ile erişilebiliyor.`,
    },
    source: SCARLETT2_SRC,
  };
}

// ---------------------------------------------------------------- Canon PIXMA, Linux (Canon IJ Printer Driver for Linux)

const g3010Linux = canonIjLinux('PIXMA G3010', '5.60', 'https://asia.canon/en/support/0100948801?model=PIXMA+G3010', 'Ubuntu 17.10', '2018-03');
const g3000Linux = canonIjLinux('PIXMA G3000', '5.30', 'https://asia.canon/en/support/0100713101?model=PIXMA+G3000', 'Ubuntu 15.10', '2016-02');
const mg3670Linux = canonIjLinux('PIXMA MG3670', '5.20', 'https://asia.canon/en/support/0100690202', 'Ubuntu 15.04', '2015-09');

// ---------------------------------------------------------------- Logitech webcams, Linux (Ubuntu wiki)

const UBUNTU_LOGI = { label: 'Ubuntu Wiki: Logitech webcam support', url: 'https://wiki.ubuntu.com/HardwareSupportComponentsMultimediaWebCamerasLogitech' };

const c310Linux: Report = {
  system: 'linux', status: 'works',
  summary: {
    en: "The Ubuntu wiki's Logitech webcam table reports the C310 working out of the box with the standard uvcvideo driver on Ubuntu 11.10, tested with Skype video and microphone; the webcam's microphone has to be chosen as the sound input.",
    de: 'Laut der Logitech-Webcam-Tabelle im Ubuntu-Wiki funktioniert die C310 unter Ubuntu 11.10 direkt mit dem Standardtreiber uvcvideo, getestet mit Skype-Video und -Mikrofon; das Webcam-Mikrofon muss als Toneingang ausgewählt werden.',
    fr: "Le tableau des webcams Logitech du wiki Ubuntu indique que la C310 fonctionne d'emblée avec le pilote standard uvcvideo sous Ubuntu 11.10, testée avec la vidéo et le micro de Skype ; il faut choisir le micro de la webcam comme entrée audio.",
    es: 'La tabla de webcams Logitech de la wiki de Ubuntu indica que la C310 funciona de inmediato con el controlador estándar uvcvideo en Ubuntu 11.10, probada con vídeo y micrófono en Skype; hay que elegir el micrófono de la webcam como entrada de sonido.',
    it: 'La tabella delle webcam Logitech della wiki di Ubuntu riporta la C310 funzionante subito con il driver standard uvcvideo su Ubuntu 11.10, provata con video e microfono di Skype; il microfono della webcam va scelto come ingresso audio.',
    ja: 'Ubuntu Wiki の Logitech ウェブカメラ表では、C310 は Ubuntu 11.10 で標準の uvcvideo ドライバーによりそのまま動作し、Skype の映像とマイクで確認済みとされています。音声入力にはウェブカメラのマイクを選ぶ必要があります。',
    nl: 'De Logitech-webcamtabel op de Ubuntu-wiki meldt dat de C310 direct werkt met de standaard uvcvideo-driver op Ubuntu 11.10, getest met Skype-video en -microfoon; de microfoon van de webcam moet als geluidsinvoer gekozen worden.',
    pt: 'A tabela de webcams Logitech da wiki do Ubuntu informa que a C310 funciona de imediato com o driver padrão uvcvideo no Ubuntu 11.10, testada com vídeo e microfone no Skype; é preciso escolher o microfone da webcam como entrada de som.',
    tr: "Ubuntu wiki'sindeki Logitech web kamerası tablosuna göre C310, Ubuntu 11.10'da standart uvcvideo sürücüsüyle kutudan çıktığı gibi çalışıyor; Skype görüntü ve mikrofonuyla test edilmiş. Ses girişi olarak web kamerasının mikrofonu seçilmeli.",
  },
  source: UBUNTU_LOGI,
  reported: '2012-02',
};

const c525Linux: Report = {
  system: 'linux', status: 'works',
  summary: {
    en: "The Ubuntu wiki's Logitech webcam table reports the C525 working out of the box with the uvcvideo driver on Ubuntu 12.04, tested with Skype (video and microphone) and Cheese.",
    de: 'Laut der Logitech-Webcam-Tabelle im Ubuntu-Wiki funktioniert die C525 unter Ubuntu 12.04 direkt mit dem Treiber uvcvideo, getestet mit Skype (Video und Mikrofon) und Cheese.',
    fr: "Le tableau des webcams Logitech du wiki Ubuntu indique que la C525 fonctionne d'emblée avec le pilote uvcvideo sous Ubuntu 12.04, testée avec Skype (vidéo et micro) et Cheese.",
    es: 'La tabla de webcams Logitech de la wiki de Ubuntu indica que la C525 funciona de inmediato con el controlador uvcvideo en Ubuntu 12.04, probada con Skype (vídeo y micrófono) y Cheese.',
    it: 'La tabella delle webcam Logitech della wiki di Ubuntu riporta la C525 funzionante subito con il driver uvcvideo su Ubuntu 12.04, provata con Skype (video e microfono) e Cheese.',
    ja: 'Ubuntu Wiki の Logitech ウェブカメラ表では、C525 は Ubuntu 12.04 で uvcvideo ドライバーによりそのまま動作し、Skype（映像とマイク）と Cheese で確認済みとされています。',
    nl: 'De Logitech-webcamtabel op de Ubuntu-wiki meldt dat de C525 direct werkt met de uvcvideo-driver op Ubuntu 12.04, getest met Skype (video en microfoon) en Cheese.',
    pt: 'A tabela de webcams Logitech da wiki do Ubuntu informa que a C525 funciona de imediato com o driver uvcvideo no Ubuntu 12.04, testada com Skype (vídeo e microfone) e Cheese.',
    tr: "Ubuntu wiki'sindeki Logitech web kamerası tablosuna göre C525, Ubuntu 12.04'te uvcvideo sürücüsüyle kutudan çıktığı gibi çalışıyor; Skype (görüntü ve mikrofon) ve Cheese ile test edilmiş.",
  },
  source: UBUNTU_LOGI,
  reported: '2012-06',
};

// ---------------------------------------------------------------- HP LaserJet P1005, Windows 11

const p1005W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "In an HP Community thread marked solved, an HP administrator says the LaserJet P1005 driver can be installed on Windows 11 from HP's support site (Windows Update or the HP app are named as alternatives); the person who asked did not report back.",
    de: 'In einem als gelöst markierten Thread der HP Community schreibt ein HP-Administrator, dass sich der Treiber für den LaserJet P1005 unter Windows 11 von HPs Support-Website installieren lässt (alternativ über Windows Update oder die HP-App); der Fragesteller hat sich danach nicht mehr gemeldet.',
    fr: "Dans un fil de la communauté HP marqué comme résolu, un administrateur HP indique que le pilote de la LaserJet P1005 s'installe sous Windows 11 depuis le site d'assistance HP (Windows Update ou l'application HP étant cités comme alternatives) ; l'auteur de la question n'a pas donné suite.",
    es: 'En un hilo de HP Community marcado como resuelto, un administrador de HP dice que el controlador de la LaserJet P1005 se puede instalar en Windows 11 desde el sitio de soporte de HP (con Windows Update o la app de HP como alternativas); quien preguntó no volvió a responder.',
    it: "In una discussione della HP Community segnata come risolta, un amministratore HP afferma che il driver della LaserJet P1005 si può installare su Windows 11 dal sito di supporto HP (in alternativa tramite Windows Update o l'app HP); chi aveva chiesto non ha poi risposto.",
    ja: '解決済みとされた HP コミュニティのスレッドで、HP の管理者が LaserJet P1005 のドライバーは HP サポートサイトから Windows 11 にインストールできる（Windows Update や HP アプリでも可）と回答しています。質問者からのその後の報告はありません。',
    nl: 'In een als opgelost gemarkeerde HP Community-thread zegt een HP-beheerder dat de driver voor de LaserJet P1005 op Windows 11 te installeren is via HP\'s supportsite (met Windows Update of de HP-app als alternatief); de vraagsteller heeft niet meer gereageerd.',
    pt: 'Num tópico da HP Community marcado como resolvido, um administrador da HP diz que o driver da LaserJet P1005 pode ser instalado no Windows 11 pelo site de suporte da HP (com o Windows Update ou o app da HP como alternativas); quem perguntou não deu retorno.',
    tr: "Çözüldü olarak işaretlenmiş bir HP Community başlığında bir HP yöneticisi, LaserJet P1005 sürücüsünün HP destek sitesinden Windows 11'e kurulabildiğini söylüyor (alternatif olarak Windows Update veya HP uygulaması); soruyu soran kişi sonradan geri dönüş yapmadı.",
  },
  source: { label: 'HP Community', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/driver-for-laser-jet-P1005hp-for-windows-11-is-possible/td-p/9100204' },
  reported: '2024-06',
};

// ---------------------------------------------------------------- Elgato Game Capture 4K S (new)

const ELGATO_4KS = { label: 'Elgato: Game Capture 4K S system requirements', url: 'https://help.elgato.com/hc/en-us/articles/37300137213201-Elgato-Game-Capture-4K-S-System-Requirements' };

const cap4ksW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "Elgato's system requirements for the Game Capture 4K S name Windows 11 (64-bit) or newer, with at least an 8th-gen Intel Core i5 or AMD Ryzen CPU, a GeForce GTX 10-series class GPU and a USB 3.0 Type-C port.",
    de: 'Elgatos Systemanforderungen für die Game Capture 4K S nennen Windows 11 (64 Bit) oder neuer, dazu mindestens einen Intel Core i5 der 8. Generation oder AMD Ryzen, eine GPU der Klasse GeForce GTX 10 und einen USB-3.0-Type-C-Anschluss.',
    fr: "La configuration requise d'Elgato pour la Game Capture 4K S indique Windows 11 (64 bits) ou plus récent, avec au minimum un Intel Core i5 de 8e génération ou un AMD Ryzen, un GPU de classe GeForce GTX série 10 et un port USB 3.0 Type-C.",
    es: 'Los requisitos de sistema de Elgato para la Game Capture 4K S indican Windows 11 (64 bits) o posterior, con al menos un Intel Core i5 de 8.ª generación o un AMD Ryzen, una GPU tipo GeForce GTX serie 10 y un puerto USB 3.0 Type-C.',
    it: 'I requisiti di sistema Elgato per la Game Capture 4K S indicano Windows 11 (64 bit) o successivo, con almeno un Intel Core i5 di 8ª generazione o un AMD Ryzen, una GPU di classe GeForce GTX serie 10 e una porta USB 3.0 Type-C.',
    ja: 'Elgato の Game Capture 4K S の動作環境は Windows 11（64 ビット）以降で、第 8 世代以降の Intel Core i5 または AMD Ryzen、GeForce GTX 10 シリーズ相当の GPU、USB 3.0 Type-C ポートが必要とされています。',
    nl: 'Elgato\'s systeemvereisten voor de Game Capture 4K S noemen Windows 11 (64-bit) of nieuwer, met minimaal een Intel Core i5 van de 8e generatie of AMD Ryzen, een GPU in de klasse GeForce GTX 10-serie en een USB 3.0 Type-C-poort.',
    pt: 'Os requisitos de sistema da Elgato para a Game Capture 4K S indicam Windows 11 (64 bits) ou mais recente, com pelo menos um Intel Core i5 de 8ª geração ou AMD Ryzen, uma GPU da classe GeForce GTX série 10 e uma porta USB 3.0 Type-C.',
    tr: "Elgato'nun Game Capture 4K S sistem gereksinimleri Windows 11 (64 bit) veya daha yenisini, en az 8. nesil Intel Core i5 ya da AMD Ryzen işlemciyi, GeForce GTX 10 serisi sınıfında bir GPU'yu ve USB 3.0 Type-C bağlantı noktasını belirtiyor.",
  },
  source: ELGATO_4KS,
  reported: '2026-11',
};

const cap4ksMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Elgato's system requirements for the Game Capture 4K S list macOS 13 or newer on a Mac with an Apple M1 chip or better and a USB 3.0 Type-C port; Intel Macs are not listed.",
    de: 'Elgatos Systemanforderungen für die Game Capture 4K S nennen macOS 13 oder neuer auf einem Mac mit Apple M1 oder besser und USB-3.0-Type-C-Anschluss; Intel-Macs werden nicht aufgeführt.',
    fr: "La configuration requise d'Elgato pour la Game Capture 4K S indique macOS 13 ou plus récent sur un Mac doté d'une puce Apple M1 ou supérieure et d'un port USB 3.0 Type-C ; les Mac Intel ne sont pas mentionnés.",
    es: 'Los requisitos de sistema de Elgato para la Game Capture 4K S indican macOS 13 o posterior en un Mac con chip Apple M1 o superior y un puerto USB 3.0 Type-C; los Mac con Intel no aparecen.',
    it: 'I requisiti di sistema Elgato per la Game Capture 4K S indicano macOS 13 o successivo su un Mac con chip Apple M1 o superiore e una porta USB 3.0 Type-C; i Mac Intel non sono elencati.',
    ja: 'Elgato の Game Capture 4K S の動作環境は macOS 13 以降、Apple M1 以上のチップを搭載し USB 3.0 Type-C ポートを備えた Mac とされています。Intel Mac は記載されていません。',
    nl: 'Elgato\'s systeemvereisten voor de Game Capture 4K S noemen macOS 13 of nieuwer op een Mac met Apple M1-chip of beter en een USB 3.0 Type-C-poort; Intel-Macs staan er niet bij.',
    pt: 'Os requisitos de sistema da Elgato para a Game Capture 4K S indicam macOS 13 ou mais recente num Mac com chip Apple M1 ou superior e porta USB 3.0 Type-C; Macs Intel não são citados.',
    tr: "Elgato'nun Game Capture 4K S sistem gereksinimleri, Apple M1 veya daha iyi bir çipe ve USB 3.0 Type-C bağlantı noktasına sahip bir Mac'te macOS 13 veya daha yenisini belirtiyor; Intel Mac'ler listede yok.",
  },
  source: ELGATO_4KS,
  reported: '2026-11',
};

// ---------------------------------------------------------------- Behringer UM2 (new)

const UM2_URL = 'https://www.behringer.com/en/products/0805-AAL?tab=specifications';

const um2W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Behringer\'s UM2 page lists "Windows XP or higher" as supported and says the Windows driver is a download from behringer.com; Windows 11 is not named separately.',
    de: 'Behringers Seite zum UM2 nennt „Windows XP oder höher“ als unterstützt und verweist für den Windows-Treiber auf einen Download bei behringer.com; Windows 11 wird nicht eigens erwähnt.',
    fr: 'La page Behringer de l\'UM2 indique « Windows XP ou supérieur » et précise que le pilote Windows se télécharge sur behringer.com ; Windows 11 n\'est pas cité nommément.',
    es: 'La página de Behringer de la UM2 indica «Windows XP o superior» y dice que el controlador de Windows se descarga de behringer.com; Windows 11 no se nombra por separado.',
    it: 'La pagina Behringer della UM2 indica «Windows XP o superiore» e dice che il driver Windows si scarica da behringer.com; Windows 11 non è citato espressamente.',
    ja: 'Behringer の UM2 ページでは対応 OS を「Windows XP 以降」とし、Windows 用ドライバーは behringer.com からダウンロードできるとしています。Windows 11 は個別には明記されていません。',
    nl: 'Behringers pagina van de UM2 noemt "Windows XP of hoger" als ondersteund en zegt dat de Windows-driver via behringer.com te downloaden is; Windows 11 wordt niet apart genoemd.',
    pt: 'A página da Behringer da UM2 indica "Windows XP ou superior" e diz que o driver de Windows é baixado em behringer.com; o Windows 11 não é citado separadamente.',
    tr: 'Behringer\'in UM2 sayfası "Windows XP veya üstü"nü destekli gösteriyor ve Windows sürücüsünün behringer.com\'dan indirildiğini söylüyor; Windows 11 ayrıca adıyla anılmıyor.',
  },
  source: { label: 'Behringer: UM2 product page', url: UM2_URL },
};

// ---------------------------------------------------------------- Run

export const run20261230c: Device[] = [
  { slug: 'elgato-game-capture-4k-s', type: 'capture-cards', brand: 'Elgato', model: 'Game Capture 4K S', kind: CAPTURE_KIND, reports: [cap4ksW11, cap4ksMac] },
  { slug: 'behringer-um2', type: 'audio', brand: 'Behringer', model: 'U-Phoria UM2', kind: AUDIO_KIND, reports: [um2W11, behringerMac('UM2', UM2_URL)] },
];

export const run20261230cExtra: Record<string, Report[]> = {
  // Focusrite, Linux
  'focusrite-scarlett-2i2-3rd-gen': [scarlettLinux('Scarlett 2i2 3rd Gen')],
  'focusrite-scarlett-solo-3rd-gen': [scarlettLinux('Scarlett Solo 3rd Gen')],
  'focusrite-scarlett-4i4-3rd-gen': [scarlettLinux('Scarlett 4i4 3rd Gen')],
  'focusrite-scarlett-2i2-4th-gen': [scarlettLinux('Scarlett 2i2 4th Gen')],
  'focusrite-scarlett-solo-4th-gen': [scarlettLinux('Scarlett Solo 4th Gen')],
  'focusrite-scarlett-4i4-4th-gen': [scarlettLinux('Scarlett 4i4 4th Gen')],
  // Canon, Linux
  'canon-pixma-g3010': [g3010Linux],
  'canon-pixma-g3000': [g3000Linux],
  'canon-pixma-mg3670': [mg3670Linux],
  // Logitech, Linux
  'logitech-c310': [c310Linux],
  'logitech-c525': [c525Linux],
  // HP, Windows 11
  'hp-laserjet-p1005': [p1005W11],
};
