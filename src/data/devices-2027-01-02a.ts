// Run 2027-01-02a (depth run): two new devices, each with Windows 11, macOS and Linux covered: Canon PIXMA G3730
// and G2730 (Canon Asia MP Driver Ver.1.04 pages listing Windows 11, Canon Asia macOS compatibility list = AirPrint
// on macOS 14/15/26, IJ Printer Driver Ver. 6.60 for Linux page naming both models).
// Extra reports for existing pages: Linux for seven HP models that only had a Windows 11 report (HPLIP 3.23.12
// device data), Linux for Canon PIXMA G6070 / G5070 / GM2070 / TS8370 / E3370 (Canon IJ Printer Driver Ver. 5.90),
// Linux for Logitech QuickCam Pro 9000 and Epson Perfection V300 Photo (Ubuntu wiki hardware tables) and Linux for
// the Audient iD14 (Audient's class-compliance article). Every report links to the page it was taken from.

import type { Device, Report } from './devices';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint } from './devices-2026-12-19a';
import { canonIjLinux } from './devices-2026-12-30b';
import { hplipLinux } from './templates';

// ---------------------------------------------------------------- Canon PIXMA G3730 / G2730 (new)

const G3X30_LINUX_URL = 'https://asia.canon/en/support/0101175101?model=PIXMA+G3730';

// ---------------------------------------------------------------- Canon PIXMA, Linux (IJ Printer Driver Ver. 5.90)

const TS_LINUX_590 = 'https://asia.canon/en/support/0101048201?model=PIXMA+TS5370';
const ij590 = (model: string) => canonIjLinux(model, '5.90', TS_LINUX_590, 'Ubuntu 19.04', '2019-09');

// ---------------------------------------------------------------- Logitech QuickCam Pro 9000, Linux

const qcPro9000Linux: Report = {
  system: 'linux', status: 'works',
  summary: {
    en: "The Ubuntu wiki's Logitech webcam table reports the QuickCam Pro 9000 working out of the box with the standard uvcvideo driver on Ubuntu 7.10 to 9.04, though setting the focus needed extra steps; a later entry from 2009 is more mixed, so results on very old releases varied.",
    de: 'Die Logitech-Webcam-Tabelle im Ubuntu-Wiki meldet, dass die QuickCam Pro 9000 unter Ubuntu 7.10 bis 9.04 mit dem Standardtreiber uvcvideo sofort funktioniert, nur die Fokussteuerung brauchte zusätzliche Schritte; ein späterer Eintrag von 2009 fällt gemischter aus, auf sehr alten Versionen waren die Ergebnisse also unterschiedlich.',
    fr: "Le tableau des webcams Logitech du wiki Ubuntu indique que la QuickCam Pro 9000 fonctionne directement avec le pilote standard uvcvideo sous Ubuntu 7.10 à 9.04, seul le réglage de la mise au point demandant des étapes en plus ; une entrée plus tardive de 2009 est plus mitigée, les résultats variaient donc sur ces très anciennes versions.",
    es: 'La tabla de webcams Logitech de la wiki de Ubuntu indica que la QuickCam Pro 9000 funciona nada más conectarla con el controlador estándar uvcvideo en Ubuntu 7.10 a 9.04, aunque ajustar el enfoque requería pasos extra; una entrada posterior de 2009 es más dispar, así que en versiones tan antiguas los resultados variaban.',
    it: "La tabella delle webcam Logitech della wiki di Ubuntu riporta che la QuickCam Pro 9000 funziona subito con il driver standard uvcvideo su Ubuntu da 7.10 a 9.04, anche se la regolazione della messa a fuoco richiedeva passaggi in più; una voce successiva del 2009 è più contrastante, quindi su versioni così vecchie i risultati variavano.",
    ja: 'Ubuntu Wiki の Logitech ウェブカメラ表では、QuickCam Pro 9000 は Ubuntu 7.10〜9.04 で標準の uvcvideo ドライバーによりそのまま動作したと報告されています（フォーカス調整には追加の手順が必要）。2009 年の後の記載はより評価が分かれており、非常に古いバージョンでは結果にばらつきがありました。',
    nl: 'De Logitech-webcamtabel op de Ubuntu-wiki meldt dat de QuickCam Pro 9000 op Ubuntu 7.10 tot 9.04 direct werkt met de standaard uvcvideo-driver, al vroeg het instellen van de scherpstelling extra stappen; een latere vermelding uit 2009 is wisselender, dus op zulke oude versies liepen de resultaten uiteen.',
    pt: 'A tabela de webcams Logitech da wiki do Ubuntu informa que a QuickCam Pro 9000 funciona de imediato com o driver padrão uvcvideo no Ubuntu 7.10 a 9.04, embora o ajuste de foco exigisse passos extras; uma entrada posterior, de 2009, é mais dividida, então nessas versões tão antigas os resultados variavam.',
    tr: "Ubuntu wiki'sindeki Logitech web kamerası tablosu QuickCam Pro 9000'in Ubuntu 7.10–9.04'te standart uvcvideo sürücüsüyle kutudan çıktığı gibi çalıştığını bildiriyor, yalnızca odak ayarı ek adımlar gerektirmiş; 2009 tarihli sonraki bir kayıt daha karışık, yani bu çok eski sürümlerde sonuçlar değişkenmiş.",
  },
  source: { label: 'Ubuntu Wiki: Logitech webcam support', url: 'https://wiki.ubuntu.com/HardwareSupportComponentsMultimediaWebCamerasLogitech' },
  reported: '2008-01',
};

// ---------------------------------------------------------------- Audient iD14, Linux (partial)

const id14Linux: Report = {
  system: 'linux', status: 'partial',
  summary: {
    en: 'Audient says the original iD14 is largely USB class compliant, so on systems other than macOS and Windows, such as Linux, audio and some level controls work with the generic USB audio driver, but digital format switching, monitor control and routing are not available there.',
    de: 'Laut Audient ist das ursprüngliche iD14 weitgehend USB-klassenkonform: Auf anderen Systemen als macOS und Windows, etwa Linux, funktionieren Audio und einige Pegelregler mit dem generischen USB-Audiotreiber, Umschaltung des Digitalformats, Monitorsteuerung und Routing stehen dort aber nicht zur Verfügung.',
    fr: "Selon Audient, l'iD14 d'origine est en grande partie conforme à la classe audio USB : sur d'autres systèmes que macOS et Windows, comme Linux, l'audio et certains réglages de niveau fonctionnent avec le pilote audio USB générique, mais le changement de format numérique, le contrôle du monitoring et le routage n'y sont pas disponibles.",
    es: 'Audient indica que el iD14 original es en gran parte compatible con la clase de audio USB, así que en sistemas distintos de macOS y Windows, como Linux, el audio y algunos controles de nivel funcionan con el controlador USB genérico, pero el cambio de formato digital, el control de monitorización y el enrutamiento no están disponibles.',
    it: "Secondo Audient l'iD14 originale è in gran parte conforme alla classe audio USB, quindi su sistemi diversi da macOS e Windows, come Linux, l'audio e alcuni controlli di livello funzionano con il driver audio USB generico, ma il cambio del formato digitale, il controllo del monitoraggio e il routing non sono disponibili.",
    ja: 'Audient によると初代 iD14 はほぼ USB クラスコンプライアントで、Linux など macOS と Windows 以外のシステムでも汎用 USB オーディオドライバーで音声と一部のレベル調整は使えますが、デジタルフォーマットの切り替え、モニターコントロール、ルーティングは使えません。',
    nl: 'Volgens Audient is de originele iD14 grotendeels USB-klassecompatibel: op andere systemen dan macOS en Windows, zoals Linux, werken audio en een deel van de niveauregelingen met de generieke USB-audiodriver, maar het wisselen van digitaal formaat, monitorbediening en routing zijn daar niet beschikbaar.',
    pt: 'A Audient diz que o iD14 original é em grande parte compatível com a classe de áudio USB, então em sistemas que não sejam macOS e Windows, como o Linux, o áudio e alguns controles de nível funcionam com o driver USB genérico, mas a troca de formato digital, o controle de monitoração e o roteamento não ficam disponíveis.',
    tr: "Audient'a göre ilk iD14 büyük ölçüde USB sınıf uyumlu; bu yüzden Linux gibi macOS ve Windows dışındaki sistemlerde ses ve bazı seviye kontrolleri genel USB ses sürücüsüyle çalışıyor, ancak dijital format değiştirme, monitör kontrolü ve yönlendirme orada kullanılamıyor.",
  },
  source: { label: 'Audient Support: Is iD14 class compliant?', url: 'https://support.audient.com/hc/en-us/articles/204721819-Is-iD14-Class-Compliant' },
  reported: '2019-10',
};

// ---------------------------------------------------------------- Epson Perfection V300 Photo, Linux (workaround)

const v300Linux: Report = {
  system: 'linux', status: 'workaround',
  summary: {
    en: "The Ubuntu wiki's Epson scanner table reports the Perfection V300 Photo working on 32-bit Ubuntu 10.10 with the epkowa backend, but only after installing Epson's Image Scan (iscan) and esci-interpreter packages from AVASYS plus an older libltdl3 library; it is not in the standard SANE backends.",
    de: 'Die Epson-Scanner-Tabelle im Ubuntu-Wiki meldet, dass der Perfection V300 Photo unter 32-Bit-Ubuntu 10.10 mit dem Backend epkowa läuft, aber erst nach Installation von Epsons Image Scan (iscan) und esci-interpreter von AVASYS sowie einer älteren libltdl3-Bibliothek; in den Standard-SANE-Backends ist er nicht enthalten.',
    fr: "Le tableau des scanners Epson du wiki Ubuntu indique que le Perfection V300 Photo fonctionne sous Ubuntu 10.10 32 bits avec le backend epkowa, mais seulement après avoir installé Image Scan (iscan) et esci-interpreter d'AVASYS ainsi qu'une ancienne bibliothèque libltdl3 ; il ne fait pas partie des backends SANE standard.",
    es: 'La tabla de escáneres Epson de la wiki de Ubuntu indica que el Perfection V300 Photo funciona en Ubuntu 10.10 de 32 bits con el backend epkowa, pero solo tras instalar los paquetes Image Scan (iscan) y esci-interpreter de AVASYS y una biblioteca libltdl3 antigua; no está en los backends estándar de SANE.',
    it: 'La tabella degli scanner Epson della wiki di Ubuntu riporta che il Perfection V300 Photo funziona su Ubuntu 10.10 a 32 bit con il backend epkowa, ma solo dopo aver installato i pacchetti Image Scan (iscan) ed esci-interpreter di AVASYS e una vecchia libreria libltdl3; non è tra i backend SANE standard.',
    ja: 'Ubuntu Wiki のエプソン製スキャナー表では、Perfection V300 Photo は 32 ビット版 Ubuntu 10.10 で epkowa バックエンドにより動作したと報告されていますが、AVASYS の Image Scan（iscan）と esci-interpreter パッケージ、さらに古い libltdl3 ライブラリを入れる必要がありました。標準の SANE バックエンドには含まれていません。',
    nl: 'De Epson-scannertabel op de Ubuntu-wiki meldt dat de Perfection V300 Photo werkt op 32-bits Ubuntu 10.10 met de epkowa-backend, maar pas na het installeren van Epsons Image Scan (iscan) en esci-interpreter van AVASYS plus een oudere libltdl3-bibliotheek; hij zit niet in de standaard SANE-backends.',
    pt: 'A tabela de scanners Epson da wiki do Ubuntu informa que o Perfection V300 Photo funciona no Ubuntu 10.10 de 32 bits com o backend epkowa, mas só depois de instalar os pacotes Image Scan (iscan) e esci-interpreter da AVASYS e uma biblioteca libltdl3 antiga; ele não está nos backends padrão do SANE.',
    tr: "Ubuntu wiki'sindeki Epson tarayıcı tablosu Perfection V300 Photo'nun 32 bit Ubuntu 10.10'da epkowa arka ucuyla çalıştığını, ancak bunun için AVASYS'in Image Scan (iscan) ve esci-interpreter paketleriyle eski bir libltdl3 kütüphanesinin kurulması gerektiğini bildiriyor; standart SANE arka uçlarında yer almıyor.",
  },
  source: { label: 'Ubuntu Wiki: Epson scanner support', url: 'https://wiki.ubuntu.com/HardwareSupportComponentsScannersEpson' },
  reported: '2011-01',
};

// ---------------------------------------------------------------- exports

export const run20270102a: Device[] = [
  {
    slug: 'canon-pixma-g3730', type: 'printers', brand: 'Canon', model: 'PIXMA G3730', kind: INKJET_AIO,
    reports: [
      canonAsiaW11('PIXMA G3730', 'G3730 MP Driver Ver.1.04', 'https://asia.canon/en/support/0101171514?model=PIXMA+G3730', '2026-07'),
      canonMacAirPrint('PIXMA G3730'),
      canonIjLinux('PIXMA G3730', '6.60', G3X30_LINUX_URL, 'Ubuntu 22.10', '2023-04'),
    ],
  },
  {
    slug: 'canon-pixma-g2730', type: 'printers', brand: 'Canon', model: 'PIXMA G2730', kind: INKJET_AIO,
    reports: [
      canonAsiaW11('PIXMA G2730', 'G2730 MP Driver Ver.1.04', 'https://asia.canon/en/support/0101171414?model=PIXMA+G2730', '2026-07'),
      canonMacAirPrint('PIXMA G2730'),
      canonIjLinux('PIXMA G2730', '6.60', 'https://asia.canon/en/support/0101175101?model=PIXMA+G2730', 'Ubuntu 22.10', '2023-04'),
    ],
  },
];

export const run20270102aExtra: Record<string, Report[]> = {
  // HPLIP 3.23.12 models.dat: plugin=0 for all; scan-type > 0 for the all-in-ones.
  'hp-officejet-4630': [hplipLinux(0, true)],
  'hp-officejet-pro-8600-plus': [hplipLinux(0, true)],
  'hp-photosmart-c5280': [hplipLinux(0, true)],
  'hp-deskjet-f4180': [hplipLinux(0, true)],
  'hp-officejet-pro-k8600': [hplipLinux(0)],
  'hp-photosmart-7760': [hplipLinux(0)],
  'hp-officejet-7110': [hplipLinux(0)],
  'canon-pixma-g6070': [ij590('PIXMA G6070')],
  'canon-pixma-g5070': [ij590('PIXMA G5070')],
  'canon-pixma-gm2070': [ij590('PIXMA GM2070')],
  'canon-pixma-ts8370': [ij590('PIXMA TS8370')],
  'canon-pixma-e3370': [ij590('PIXMA E3370')],
  'logitech-quickcam-pro-9000': [qcPro9000Linux],
  'audient-id14': [id14Linux],
  'epson-perfection-v300-photo': [v300Linux],
};
