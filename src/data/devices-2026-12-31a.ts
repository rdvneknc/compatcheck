// Run 2026-12-31a (depth run): new Behringer U-Phoria UMC1820 (Behringer product page: Windows XP+ driver, macOS 10.9+
// class compliant) and Behringer U-Control UCA202 (Behringer product page: nothing to install on PC or Mac).
// Extra reports for existing pages: Linux for Brother HL-2280DW / HL-2130 / MFC-7860DW / HL-3170CDW / MFC-J430W /
// MFC-9970CDW (Brother's own download pages offer Linux rpm + deb drivers), macOS for Brother DCP-1512E (Brother EU
// download page lists macOS 13–26), macOS for Canon imageCLASS LBP6030w (Canon UFRII LT driver 1.5.16, macOS 11.7.11–27.2.1),
// macOS + Linux for Canon PIXMA MX492 and Linux for MX497 (Canon Asia MX497 page: MX490 series CUPS driver, IJ Printer
// Driver 5.10 for Linux, ScanGear MP 4.91 for Linux), macOS for Epson Perfection V600 Photo (Epson UK downloads for
// macOS), macOS for Canon SELPHY CP1500 (Canon online manual), Linux for Microsoft LifeCam Cinema (Ubuntu wiki) and
// Linux for Epson WorkForce DS-510 / DS-410 / ES-50 (SANE epsonds backend list).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';

// ---------------------------------------------------------------- Brother, Linux (Brother download pages)

function brotherLinux(model: string, url: string): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `Brother's own download page for the ${model} offers Linux drivers in both rpm and deb packages, so you can install Brother's official printer driver on common distributions such as Ubuntu, Debian or Fedora.`,
      de: `Brothers eigene Download-Seite für den ${model} bietet Linux-Treiber als rpm- und deb-Paket an; Brothers offizieller Druckertreiber lässt sich also auf gängigen Distributionen wie Ubuntu, Debian oder Fedora installieren.`,
      fr: `La page de téléchargement de Brother pour la ${model} propose des pilotes Linux en paquets rpm et deb : le pilote d'impression officiel de Brother s'installe donc sur les distributions courantes comme Ubuntu, Debian ou Fedora.`,
      es: `La propia página de descargas de Brother para la ${model} ofrece controladores para Linux en paquetes rpm y deb, así que el controlador oficial de impresión de Brother se puede instalar en distribuciones habituales como Ubuntu, Debian o Fedora.`,
      it: `La pagina download di Brother per la ${model} offre driver Linux sia in pacchetti rpm sia deb, quindi il driver di stampa ufficiale Brother si installa sulle distribuzioni più comuni come Ubuntu, Debian o Fedora.`,
      ja: `Brother の ${model} ダウンロードページでは Linux 用ドライバーが rpm と deb の両方で提供されており、Ubuntu、Debian、Fedora などの一般的なディストリビューションに Brother 公式のプリンタードライバーをインストールできます。`,
      nl: `Brothers eigen downloadpagina voor de ${model} biedt Linux-drivers als rpm- en deb-pakket, dus Brothers officiële printerdriver is te installeren op gangbare distributies zoals Ubuntu, Debian of Fedora.`,
      pt: `A própria página de downloads da Brother para a ${model} oferece drivers para Linux em pacotes rpm e deb, então o driver de impressão oficial da Brother pode ser instalado em distribuições comuns como Ubuntu, Debian ou Fedora.`,
      tr: `Brother'ın ${model} için kendi indirme sayfası Linux sürücülerini hem rpm hem deb paketi olarak sunuyor; yani Brother'ın resmî yazıcı sürücüsü Ubuntu, Debian veya Fedora gibi yaygın dağıtımlara kurulabiliyor.`,
    },
    source: { label: `Brother: ${model} downloads`, url },
  };
}

// ---------------------------------------------------------------- Brother DCP-1512E, macOS

const DCP1512E_URL = 'https://support.brother.com/g/b/downloadtop.aspx?c=eu_ot&lang=en&prod=dcp1512e_eu';

const dcp1512eMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Brother's European download page for the DCP-1512E offers downloads for macOS 13, 14, 15 and macOS 26, so the printer is still covered by Brother on current Macs.",
    de: 'Brothers europäische Download-Seite für den DCP-1512E bietet Downloads für macOS 13, 14, 15 und macOS 26; das Gerät wird von Brother also auch auf aktuellen Macs noch unterstützt.',
    fr: "La page de téléchargement européenne de Brother pour la DCP-1512E propose des fichiers pour macOS 13, 14, 15 et macOS 26 : l'appareil reste donc pris en charge par Brother sur les Mac actuels.",
    es: 'La página europea de descargas de Brother para la DCP-1512E ofrece descargas para macOS 13, 14, 15 y macOS 26, así que Brother sigue dando soporte al equipo en los Mac actuales.',
    it: 'La pagina download europea di Brother per la DCP-1512E offre file per macOS 13, 14, 15 e macOS 26, quindi il dispositivo è ancora supportato da Brother sui Mac attuali.',
    ja: 'Brother の欧州向け DCP-1512E ダウンロードページでは macOS 13、14、15、macOS 26 向けのダウンロードが用意されており、現行の Mac でも Brother のサポート対象です。',
    nl: 'Brothers Europese downloadpagina voor de DCP-1512E biedt downloads voor macOS 13, 14, 15 en macOS 26; het apparaat wordt door Brother dus ook op huidige Macs nog ondersteund.',
    pt: 'A página europeia de downloads da Brother para a DCP-1512E oferece arquivos para macOS 13, 14, 15 e macOS 26, então o aparelho continua com suporte da Brother nos Macs atuais.',
    tr: "Brother'ın DCP-1512E için Avrupa indirme sayfası macOS 13, 14, 15 ve macOS 26 için indirmeler sunuyor; yani cihaz güncel Mac'lerde de Brother tarafından destekleniyor.",
  },
  source: { label: 'Brother: DCP-1512E downloads (Europe)', url: DCP1512E_URL },
};

// ---------------------------------------------------------------- Canon imageCLASS LBP6030w, macOS

const lbp6030wMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Canon's UFRII LT printer driver 1.5.16 for Mac names the imageCLASS LBP6030/LBP6030B/LBP6030w among its supported models and covers macOS 11.7.11 up to macOS 27.2.1.",
    de: 'Canons UFRII-LT-Druckertreiber 1.5.16 für Mac führt den imageCLASS LBP6030/LBP6030B/LBP6030w unter den unterstützten Modellen und deckt macOS 11.7.11 bis macOS 27.2.1 ab.',
    fr: "Le pilote d'impression UFRII LT 1.5.16 de Canon pour Mac cite l'imageCLASS LBP6030/LBP6030B/LBP6030w parmi les modèles pris en charge et couvre macOS 11.7.11 à macOS 27.2.1.",
    es: 'El controlador de impresión UFRII LT 1.5.16 de Canon para Mac incluye la imageCLASS LBP6030/LBP6030B/LBP6030w entre los modelos compatibles y cubre de macOS 11.7.11 a macOS 27.2.1.',
    it: 'Il driver di stampa UFRII LT 1.5.16 di Canon per Mac elenca la imageCLASS LBP6030/LBP6030B/LBP6030w tra i modelli supportati e copre da macOS 11.7.11 a macOS 27.2.1.',
    ja: 'キヤノンの Mac 用 UFRII LT プリンタードライバー 1.5.16 は、対応機種に imageCLASS LBP6030/LBP6030B/LBP6030w を挙げており、macOS 11.7.11 から macOS 27.2.1 までに対応しています。',
    nl: 'Canons UFRII LT-printerdriver 1.5.16 voor Mac noemt de imageCLASS LBP6030/LBP6030B/LBP6030w bij de ondersteunde modellen en dekt macOS 11.7.11 tot en met macOS 27.2.1.',
    pt: 'O driver de impressão UFRII LT 1.5.16 da Canon para Mac inclui a imageCLASS LBP6030/LBP6030B/LBP6030w entre os modelos suportados e cobre do macOS 11.7.11 ao macOS 27.2.1.',
    tr: "Canon'un Mac için UFRII LT yazıcı sürücüsü 1.5.16, imageCLASS LBP6030/LBP6030B/LBP6030w modelini desteklenen modeller arasında sayıyor ve macOS 11.7.11'den macOS 27.2.1'e kadar olan sürümleri kapsıyor.",
  },
  source: { label: 'Canon Asia: [Mac] UFRII LT Printer Driver Ver.1.5.16', url: 'https://asia.canon/en/support/0101320601' },
  reported: '2026-11',
};

// ---------------------------------------------------------------- Canon PIXMA MX490 series (MX492 / MX497)

const MX497_URL = 'https://asia.canon/en/support/PIXMA%20MX497/model';
const MX497_SRC = { label: 'Canon Asia: PIXMA MX497 drivers & downloads', url: MX497_URL };

const mx492Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Canon's support page for the MX490 series (shown under the MX497) offers an MX490 series CUPS printer driver 16.40.1.0 for Mac from September 2022 and ICA scanner drivers up to version 5.0.0, so the MX492 can print and scan on a Mac with Canon's own software.",
    de: 'Canons Support-Seite für die MX490-Serie (geführt unter dem MX497) bietet einen MX490-series-CUPS-Druckertreiber 16.40.1.0 für Mac vom September 2022 sowie ICA-Scannertreiber bis Version 5.0.0; der MX492 kann am Mac also mit Canons eigener Software drucken und scannen.',
    fr: "La page d'assistance Canon de la série MX490 (présentée sous la MX497) propose un pilote d'impression CUPS MX490 series 16.40.1.0 pour Mac de septembre 2022 et des pilotes de numérisation ICA jusqu'à la version 5.0.0 : la MX492 imprime et numérise donc sur Mac avec les logiciels de Canon.",
    es: 'La página de soporte de Canon para la serie MX490 (mostrada bajo la MX497) ofrece un controlador de impresión CUPS MX490 series 16.40.1.0 para Mac de septiembre de 2022 y controladores de escaneo ICA hasta la versión 5.0.0, así que la MX492 imprime y escanea en Mac con el software de Canon.',
    it: 'La pagina di supporto Canon della serie MX490 (mostrata sotto la MX497) offre un driver di stampa CUPS MX490 series 16.40.1.0 per Mac del settembre 2022 e driver di scansione ICA fino alla versione 5.0.0, quindi la MX492 stampa e scansiona su Mac con il software Canon.',
    ja: 'キヤノンの MX490 シリーズのサポートページ（MX497 として掲載）では、2022 年 9 月公開の Mac 用 MX490 series CUPS プリンタードライバー 16.40.1.0 と、バージョン 5.0.0 までの ICA スキャナードライバーが提供されており、MX492 はキヤノン純正ソフトで Mac から印刷・スキャンできます。',
    nl: 'Canons supportpagina voor de MX490-serie (vermeld onder de MX497) biedt een MX490 series CUPS-printerdriver 16.40.1.0 voor Mac uit september 2022 en ICA-scannerdrivers tot versie 5.0.0, dus de MX492 kan op een Mac afdrukken en scannen met Canons eigen software.',
    pt: 'A página de suporte da Canon para a série MX490 (exibida sob a MX497) oferece um driver de impressão CUPS MX490 series 16.40.1.0 para Mac de setembro de 2022 e drivers de digitalização ICA até a versão 5.0.0, então a MX492 imprime e digitaliza no Mac com o software da Canon.',
    tr: "Canon'un MX490 serisi destek sayfası (MX497 altında gösteriliyor) Mac için Eylül 2022 tarihli MX490 series CUPS yazıcı sürücüsü 16.40.1.0'ı ve 5.0.0 sürümüne kadar ICA tarayıcı sürücülerini sunuyor; yani MX492, Mac'te Canon'un kendi yazılımıyla yazdırıp tarayabiliyor.",
  },
  source: MX497_SRC,
  reported: '2023-09',
};

function mx490Linux(model: string): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `Canon's MX490 series support page offers its own Linux drivers for the ${model}: IJ Printer Driver 5.10 (deb, rpm and source, February 2015) for printing and ScanGear MP 4.91 for scanning.`,
      de: `Canons Support-Seite zur MX490-Serie bietet eigene Linux-Treiber für den ${model}: IJ Printer Driver 5.10 (deb, rpm und Quellcode, Februar 2015) zum Drucken und ScanGear MP 4.91 zum Scannen.`,
      fr: `La page d'assistance Canon de la série MX490 propose des pilotes Linux maison pour la ${model} : IJ Printer Driver 5.10 (deb, rpm et sources, février 2015) pour l'impression et ScanGear MP 4.91 pour la numérisation.`,
      es: `La página de soporte de Canon de la serie MX490 ofrece controladores propios para Linux para la ${model}: IJ Printer Driver 5.10 (deb, rpm y código fuente, febrero de 2015) para imprimir y ScanGear MP 4.91 para escanear.`,
      it: `La pagina di supporto Canon della serie MX490 offre driver Linux propri per la ${model}: IJ Printer Driver 5.10 (deb, rpm e sorgenti, febbraio 2015) per la stampa e ScanGear MP 4.91 per la scansione.`,
      ja: `キヤノンの MX490 シリーズのサポートページでは、${model} 用の Linux ドライバーとして、印刷用の IJ Printer Driver 5.10（deb・rpm・ソース、2015 年 2 月）とスキャン用の ScanGear MP 4.91 が提供されています。`,
      nl: `Canons supportpagina voor de MX490-serie biedt eigen Linux-drivers voor de ${model}: IJ Printer Driver 5.10 (deb, rpm en broncode, februari 2015) voor afdrukken en ScanGear MP 4.91 voor scannen.`,
      pt: `A página de suporte da Canon para a série MX490 oferece drivers próprios para Linux para a ${model}: IJ Printer Driver 5.10 (deb, rpm e código-fonte, fevereiro de 2015) para impressão e ScanGear MP 4.91 para digitalização.`,
      tr: `Canon'un MX490 serisi destek sayfası ${model} için kendi Linux sürücülerini sunuyor: yazdırma için IJ Printer Driver 5.10 (deb, rpm ve kaynak kodu, Şubat 2015) ve tarama için ScanGear MP 4.91.`,
    },
    source: MX497_SRC,
    reported: '2015-02',
  };
}

// ---------------------------------------------------------------- Epson Perfection V600 Photo, macOS

const v600Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Epson UK's support page for the Perfection V600 Photo offers Mac downloads including Epson Scan 2 6.7.84.0 (September 2025) and an ICA scanner driver for Image Capture (5.8.23), so the scanner is still supported by Epson on current macOS.",
    de: 'Epsons britische Support-Seite für den Perfection V600 Photo bietet Mac-Downloads, darunter Epson Scan 2 6.7.84.0 (September 2025) und einen ICA-Scannertreiber für Digitale Bilder (5.8.23); der Scanner wird von Epson also auch unter aktuellem macOS unterstützt.',
    fr: "La page d'assistance d'Epson UK pour le Perfection V600 Photo propose des téléchargements Mac, dont Epson Scan 2 6.7.84.0 (septembre 2025) et un pilote ICA pour Transfert d'images (5.8.23) : le scanner reste pris en charge par Epson sur les macOS récents.",
    es: 'La página de soporte de Epson UK para el Perfection V600 Photo ofrece descargas para Mac, entre ellas Epson Scan 2 6.7.84.0 (septiembre de 2025) y un controlador ICA para Captura de Imagen (5.8.23), así que Epson sigue dando soporte al escáner en macOS actual.',
    it: "La pagina di supporto di Epson UK per il Perfection V600 Photo offre download per Mac, tra cui Epson Scan 2 6.7.84.0 (settembre 2025) e un driver ICA per Acquisizione Immagine (5.8.23), quindi lo scanner è ancora supportato da Epson sui macOS attuali.",
    ja: 'エプソン英国の Perfection V600 Photo サポートページでは、Epson Scan 2 6.7.84.0（2025 年 9 月）やイメージキャプチャ用 ICA スキャナードライバー（5.8.23）などの Mac 用ダウンロードが提供されており、現行の macOS でもエプソンのサポート対象です。',
    nl: 'De supportpagina van Epson UK voor de Perfection V600 Photo biedt Mac-downloads, waaronder Epson Scan 2 6.7.84.0 (september 2025) en een ICA-scannerdriver voor Digitale opnamen (5.8.23); de scanner wordt door Epson dus ook op huidige macOS-versies ondersteund.',
    pt: 'A página de suporte da Epson UK para o Perfection V600 Photo oferece downloads para Mac, incluindo o Epson Scan 2 6.7.84.0 (setembro de 2025) e um driver ICA para o Captura de Imagem (5.8.23), então o scanner continua com suporte da Epson no macOS atual.',
    tr: "Epson UK'nin Perfection V600 Photo destek sayfası Epson Scan 2 6.7.84.0 (Eylül 2025) ve Görüntü Yakalama için ICA tarayıcı sürücüsü (5.8.23) dahil Mac indirmeleri sunuyor; yani tarayıcı güncel macOS'ta da Epson tarafından destekleniyor.",
  },
  source: { label: 'Epson UK: Perfection V600 Photo support (macOS downloads)', url: 'https://www.epson.co.uk/en_GB/support/sc/epson-perfection-v600/s/s881?selected-os=macOS+14+%28Sonoma%29' },
  reported: '2025-09',
};

// ---------------------------------------------------------------- Canon SELPHY CP1500, macOS

const cp1500Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Canon's online manual for the SELPHY CP1500 describes printing from macOS over Wi-Fi: the printer is added in the Mac's Printers & Scanners settings and then chosen in the print dialog; no separate driver download is mentioned.",
    de: 'Canons Online-Handbuch zum SELPHY CP1500 beschreibt das Drucken unter macOS per WLAN: Der Drucker wird in den Mac-Einstellungen unter „Drucker & Scanner“ hinzugefügt und dann im Druckdialog gewählt; ein separater Treiber-Download wird nicht erwähnt.',
    fr: "Le manuel en ligne de Canon pour la SELPHY CP1500 décrit l'impression depuis macOS en Wi-Fi : on ajoute l'imprimante dans les réglages « Imprimantes et scanners » du Mac, puis on la choisit dans la fenêtre d'impression ; aucun pilote à télécharger n'est mentionné.",
    es: 'El manual en línea de Canon para la SELPHY CP1500 describe cómo imprimir desde macOS por Wi-Fi: la impresora se añade en «Impresoras y escáneres» del Mac y luego se elige en el cuadro de impresión; no se menciona ninguna descarga de controlador aparte.',
    it: "Il manuale online di Canon per la SELPHY CP1500 descrive la stampa da macOS via Wi-Fi: la stampante si aggiunge nelle impostazioni «Stampanti e scanner» del Mac e poi si sceglie nella finestra di stampa; non si parla di driver da scaricare a parte.",
    ja: 'キヤノンの SELPHY CP1500 オンラインマニュアルでは、Wi-Fi 経由で macOS から印刷する方法として、Mac の「プリンタとスキャナ」でプリンターを追加し、印刷ダイアログで選ぶ手順が説明されています。別途ドライバーをダウンロードする記載はありません。',
    nl: 'Canons online handleiding voor de SELPHY CP1500 beschrijft afdrukken vanaf macOS via wifi: de printer wordt toegevoegd in de Mac-instellingen bij "Printers en scanners" en daarna in het afdrukvenster gekozen; een aparte driverdownload wordt niet genoemd.',
    pt: 'O manual on-line da Canon para a SELPHY CP1500 descreve a impressão a partir do macOS por Wi-Fi: a impressora é adicionada em "Impressoras e Scanners" do Mac e depois escolhida na janela de impressão; não é mencionado nenhum download de driver à parte.',
    tr: "Canon'un SELPHY CP1500 çevrim içi kılavuzu, macOS'tan Wi-Fi üzerinden yazdırmayı anlatıyor: yazıcı Mac'in Yazıcılar ve Tarayıcılar ayarlarından ekleniyor, sonra yazdırma penceresinde seçiliyor; ayrıca sürücü indirmekten söz edilmiyor.",
  },
  steps: {
    en: ['Connect the SELPHY to the same Wi-Fi router as the Mac.', 'On the Mac, open Printers & Scanners, click + and choose "Canon SELPHY CP1500", then click Add.', 'In your photo app, open the print dialog, pick the SELPHY, set paper size and copies, and print.'],
    de: ['Verbinde den SELPHY mit demselben WLAN-Router wie den Mac.', 'Öffne am Mac „Drucker & Scanner“, klicke auf + und wähle „Canon SELPHY CP1500“, dann auf „Hinzufügen“.', 'Öffne in deiner Foto-App den Druckdialog, wähle den SELPHY, stelle Papierformat und Anzahl ein und drucke.'],
    fr: ['Connectez la SELPHY au même routeur Wi-Fi que le Mac.', 'Sur le Mac, ouvrez « Imprimantes et scanners », cliquez sur +, choisissez « Canon SELPHY CP1500 » puis cliquez sur Ajouter.', "Dans votre application photo, ouvrez la fenêtre d'impression, choisissez la SELPHY, réglez le format de papier et le nombre de copies, puis imprimez."],
    es: ['Conecta la SELPHY al mismo router Wi-Fi que el Mac.', 'En el Mac, abre «Impresoras y escáneres», haz clic en +, elige «Canon SELPHY CP1500» y haz clic en Añadir.', 'En tu app de fotos, abre el cuadro de impresión, elige la SELPHY, ajusta el tamaño de papel y las copias, e imprime.'],
    it: ['Collega la SELPHY allo stesso router Wi-Fi del Mac.', 'Sul Mac apri «Stampanti e scanner», fai clic su +, scegli «Canon SELPHY CP1500» e fai clic su Aggiungi.', "Nell'app di foto apri la finestra di stampa, scegli la SELPHY, imposta formato carta e copie e stampa."],
    ja: ['SELPHY を Mac と同じ Wi-Fi ルーターに接続します。', 'Mac で「プリンタとスキャナ」を開き、＋をクリックして「Canon SELPHY CP1500」を選び、「追加」をクリックします。', '写真アプリで印刷ダイアログを開き、SELPHY を選んで用紙サイズと部数を設定し、印刷します。'],
    nl: ['Verbind de SELPHY met dezelfde wifi-router als de Mac.', 'Open op de Mac "Printers en scanners", klik op +, kies "Canon SELPHY CP1500" en klik op Voeg toe.', 'Open in je foto-app het afdrukvenster, kies de SELPHY, stel papierformaat en aantal in en druk af.'],
    pt: ['Ligue a SELPHY ao mesmo roteador Wi-Fi do Mac.', 'No Mac, abra "Impressoras e Scanners", clique em +, escolha "Canon SELPHY CP1500" e clique em Adicionar.', 'No app de fotos, abra a janela de impressão, escolha a SELPHY, ajuste o tamanho do papel e as cópias e imprima.'],
    tr: ["SELPHY'yi Mac ile aynı Wi-Fi yönlendiricisine bağla.", 'Mac\'te Yazıcılar ve Tarayıcılar\'ı aç, + düğmesine tıkla, "Canon SELPHY CP1500"ü seç ve Ekle\'ye tıkla.', "Fotoğraf uygulamanda yazdırma penceresini aç, SELPHY'yi seç, kâğıt boyutunu ve kopya sayısını ayarla ve yazdır."],
  },
  source: { label: 'Canon: SELPHY CP1500 manual — Printing from macOS', url: 'https://cam.start.canon/hy/P001/manual/html/UG-04_Print_PC_0040.html' },
};

// ---------------------------------------------------------------- Microsoft LifeCam Cinema, Linux

const lifecamCinemaLinux: Report = {
  system: 'linux', status: 'works',
  summary: {
    en: "The Ubuntu wiki's Microsoft webcam table lists the LifeCam Cinema as supported and working on Ubuntu 9.10, noting only that it may show up as /dev/video1 or higher if another camera already uses /dev/video0.",
    de: 'Die Microsoft-Webcam-Tabelle im Ubuntu-Wiki führt die LifeCam Cinema unter Ubuntu 9.10 als unterstützt und funktionierend; einziger Hinweis: Sie kann als /dev/video1 oder höher erscheinen, wenn eine andere Kamera bereits /dev/video0 belegt.',
    fr: "Le tableau des webcams Microsoft du wiki Ubuntu indique la LifeCam Cinema comme prise en charge et fonctionnelle sous Ubuntu 9.10, en notant seulement qu'elle peut apparaître en /dev/video1 ou plus si une autre caméra occupe déjà /dev/video0.",
    es: 'La tabla de webcams Microsoft de la wiki de Ubuntu marca la LifeCam Cinema como compatible y funcionando en Ubuntu 9.10, con la única nota de que puede aparecer como /dev/video1 o superior si otra cámara ya usa /dev/video0.',
    it: 'La tabella delle webcam Microsoft della wiki di Ubuntu indica la LifeCam Cinema come supportata e funzionante su Ubuntu 9.10, con la sola nota che può comparire come /dev/video1 o superiore se un\'altra webcam usa già /dev/video0.',
    ja: 'Ubuntu Wiki の Microsoft ウェブカメラ表では、LifeCam Cinema は Ubuntu 9.10 で対応・動作するとされています。注意点は、別のカメラが /dev/video0 を使っている場合に /dev/video1 以降として認識されることがある点だけです。',
    nl: 'De Microsoft-webcamtabel op de Ubuntu-wiki vermeldt de LifeCam Cinema als ondersteund en werkend op Ubuntu 9.10, met alleen de opmerking dat hij als /dev/video1 of hoger kan verschijnen als een andere camera /dev/video0 al gebruikt.',
    pt: 'A tabela de webcams Microsoft da wiki do Ubuntu indica a LifeCam Cinema como suportada e funcionando no Ubuntu 9.10, com a única observação de que ela pode aparecer como /dev/video1 ou superior se outra câmera já usar /dev/video0.',
    tr: "Ubuntu wiki'sindeki Microsoft web kamerası tablosu LifeCam Cinema'yı Ubuntu 9.10'da destekleniyor ve çalışıyor olarak gösteriyor; tek not, başka bir kamera /dev/video0'ı kullanıyorsa /dev/video1 veya sonrası olarak görünebileceği.",
  },
  source: { label: 'Ubuntu Wiki: Microsoft webcam support', url: 'https://wiki.ubuntu.com/HardwareSupportComponentsMultimediaWebCamerasMicrosoft' },
  reported: '2009-12',
};

// ---------------------------------------------------------------- Epson WorkForce DS-510 / DS-410 / ES-50, Linux (SANE epsonds)

const SANE_BACKENDS = { label: 'SANE project: supported devices by backend (epsonds)', url: 'https://www.sane-project.org/sane-backends.html' };

function epsondsLinux(model: string, rating: 'Complete' | 'Good'): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `The SANE project's device list rates the ${model} as "${rating}" under its epsonds backend, so standard Linux scanning apps such as Document Scanner or XSane can drive it over USB without Epson's own software.`,
      de: `Die Geräteliste des SANE-Projekts bewertet den ${model} im Backend epsonds mit „${rating}“; gängige Linux-Scan-Apps wie Dokumentenscanner oder XSane können ihn also per USB ohne Epsons eigene Software ansteuern.`,
      fr: `La liste des périphériques du projet SANE classe le ${model} « ${rating} » dans le backend epsonds : les applications de numérisation Linux courantes comme Numériseur de documents ou XSane peuvent donc le piloter en USB sans le logiciel d'Epson.`,
      es: `La lista de dispositivos del proyecto SANE califica el ${model} como «${rating}» en su backend epsonds, así que las aplicaciones de escaneo habituales de Linux, como Escáner de documentos o XSane, lo manejan por USB sin el software de Epson.`,
      it: `L'elenco dei dispositivi del progetto SANE valuta lo ${model} come «${rating}» nel backend epsonds, quindi le comuni app di scansione Linux come Scanner documenti o XSane lo gestiscono via USB senza il software Epson.`,
      ja: `SANE プロジェクトの対応機器一覧では、${model} は epsonds バックエンドで「${rating}」と評価されています。ドキュメントスキャナーや XSane などの標準的な Linux スキャンアプリから、エプソンのソフトなしで USB 経由で使えます。`,
      nl: `De apparatenlijst van het SANE-project beoordeelt de ${model} als "${rating}" onder de epsonds-backend, dus gangbare Linux-scanapps zoals Documentscanner of XSane kunnen hem via USB aansturen zonder Epsons eigen software.`,
      pt: `A lista de dispositivos do projeto SANE classifica o ${model} como "${rating}" no backend epsonds, então aplicativos de digitalização comuns do Linux, como o Digitalizador de documentos ou o XSane, o controlam por USB sem o software da Epson.`,
      tr: `SANE projesinin cihaz listesi ${model} modelini epsonds arka ucunda "${rating}" olarak değerlendiriyor; yani Belge Tarayıcı veya XSane gibi standart Linux tarama uygulamaları onu Epson'un kendi yazılımı olmadan USB üzerinden kullanabiliyor.`,
    },
    source: SANE_BACKENDS,
  };
}

// ---------------------------------------------------------------- Behringer U-Phoria UMC1820 (new)

const UMC1820_URL = 'https://www.behringer.com/en/products/0805-AAN';
const UMC1820_SRC = { label: 'Behringer: UMC1820 product page', url: UMC1820_URL };

const umc1820W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'Behringer\'s UMC1820 page says the interface is compatible with "Windows XP or higher" and lists a USB audio driver (version 5.72.0) to download from behringer.com; Windows 11 is not named separately.',
    de: 'Behringers Seite zum UMC1820 nennt das Interface kompatibel mit „Windows XP oder höher“ und führt einen USB-Audiotreiber (Version 5.72.0) zum Download bei behringer.com; Windows 11 wird nicht eigens erwähnt.',
    fr: 'La page Behringer de l\'UMC1820 indique une compatibilité « Windows XP ou supérieur » et propose un pilote audio USB (version 5.72.0) à télécharger sur behringer.com ; Windows 11 n\'est pas cité nommément.',
    es: 'La página de Behringer de la UMC1820 indica compatibilidad con «Windows XP o superior» y ofrece un controlador de audio USB (versión 5.72.0) para descargar de behringer.com; Windows 11 no se nombra por separado.',
    it: 'La pagina Behringer della UMC1820 indica la compatibilità con «Windows XP o superiore» e offre un driver audio USB (versione 5.72.0) da scaricare da behringer.com; Windows 11 non è citato espressamente.',
    ja: 'Behringer の UMC1820 ページでは「Windows XP 以降」に対応するとされ、behringer.com からダウンロードできる USB オーディオドライバー（バージョン 5.72.0）が掲載されています。Windows 11 は個別には明記されていません。',
    nl: 'Behringers pagina van de UMC1820 noemt de interface compatibel met "Windows XP of hoger" en vermeldt een USB-audiodriver (versie 5.72.0) om te downloaden via behringer.com; Windows 11 wordt niet apart genoemd.',
    pt: 'A página da Behringer da UMC1820 indica compatibilidade com "Windows XP ou superior" e oferece um driver de áudio USB (versão 5.72.0) para baixar em behringer.com; o Windows 11 não é citado separadamente.',
    tr: 'Behringer\'in UMC1820 sayfası arayüzün "Windows XP veya üstü" ile uyumlu olduğunu söylüyor ve behringer.com\'dan indirilecek bir USB ses sürücüsü (sürüm 5.72.0) listeliyor; Windows 11 ayrıca adıyla anılmıyor.',
  },
  source: UMC1820_SRC,
};

const umc1820Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Behringer's UMC1820 page says it works with Mac OS 10.9 Mavericks or higher and needs no driver because it is Core Audio and Core MIDI compliant; only very old versions (10.6 and earlier) have limitations or are unsupported.",
    de: 'Laut Behringers Seite zum UMC1820 funktioniert es ab Mac OS 10.9 Mavericks und braucht keinen Treiber, weil es Core-Audio- und Core-MIDI-kompatibel ist; nur sehr alte Versionen (10.6 und älter) sind eingeschränkt oder nicht unterstützt.',
    fr: "Selon la page Behringer de l'UMC1820, elle fonctionne à partir de Mac OS 10.9 Mavericks sans pilote, car elle est compatible Core Audio et Core MIDI ; seules les très anciennes versions (10.6 et antérieures) sont limitées ou non prises en charge.",
    es: 'Según la página de Behringer de la UMC1820, funciona con Mac OS 10.9 Mavericks o superior y no necesita controlador porque es compatible con Core Audio y Core MIDI; solo las versiones muy antiguas (10.6 y anteriores) tienen limitaciones o no son compatibles.',
    it: 'Secondo la pagina Behringer della UMC1820, funziona da Mac OS 10.9 Mavericks in poi senza driver, perché è conforme a Core Audio e Core MIDI; solo le versioni molto vecchie (10.6 e precedenti) hanno limitazioni o non sono supportate.',
    ja: 'Behringer の UMC1820 ページによると、Mac OS 10.9 Mavericks 以降で動作し、Core Audio と Core MIDI に準拠しているためドライバーは不要です。制限や非対応があるのは 10.6 以前のごく古いバージョンだけです。',
    nl: 'Volgens Behringers pagina van de UMC1820 werkt hij vanaf Mac OS 10.9 Mavericks en is er geen driver nodig, omdat hij Core Audio- en Core MIDI-compatibel is; alleen zeer oude versies (10.6 en ouder) hebben beperkingen of worden niet ondersteund.',
    pt: 'Segundo a página da Behringer da UMC1820, ela funciona a partir do Mac OS 10.9 Mavericks sem driver, por ser compatível com Core Audio e Core MIDI; só versões muito antigas (10.6 e anteriores) têm limitações ou não são suportadas.',
    tr: "Behringer'in UMC1820 sayfasına göre arayüz Mac OS 10.9 Mavericks ve üstünde çalışıyor ve Core Audio ile Core MIDI uyumlu olduğu için sürücü gerektirmiyor; yalnızca çok eski sürümlerde (10.6 ve öncesi) kısıtlama var ya da destek yok.",
  },
  source: UMC1820_SRC,
};

// ---------------------------------------------------------------- Behringer U-Control UCA202 (new)

const UCA202_SRC = { label: 'Behringer: UCA202 product page', url: 'https://www.behringer.com/fr/products/0805-AAC' };

const uca202W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "Behringer's UCA202 page says nothing needs to be installed and the interface works with a PC or a Mac; Windows 11 is not named, and for low-latency ASIO use the page points to the free ASIO4ALL driver.",
    de: 'Laut Behringers Seite zum UCA202 muss nichts installiert werden, das Interface funktioniert mit PC oder Mac; Windows 11 wird nicht genannt, und für ASIO mit niedriger Latenz verweist die Seite auf den kostenlosen ASIO4ALL-Treiber.',
    fr: "Selon la page Behringer de l'UCA202, rien n'est à installer et l'interface fonctionne avec un PC ou un Mac ; Windows 11 n'est pas cité et, pour l'ASIO à faible latence, la page renvoie au pilote gratuit ASIO4ALL.",
    es: 'Según la página de Behringer de la UCA202, no hay que instalar nada y la interfaz funciona con un PC o un Mac; Windows 11 no se menciona y, para usar ASIO con baja latencia, la página remite al controlador gratuito ASIO4ALL.',
    it: "Secondo la pagina Behringer della UCA202 non serve installare nulla e l'interfaccia funziona con PC o Mac; Windows 11 non è citato e per l'ASIO a bassa latenza la pagina rimanda al driver gratuito ASIO4ALL.",
    ja: 'Behringer の UCA202 ページでは、何もインストールせずに PC でも Mac でも使えるとされています。Windows 11 は明記されておらず、低レイテンシーの ASIO を使う場合は無料の ASIO4ALL ドライバーが案内されています。',
    nl: 'Volgens Behringers pagina van de UCA202 hoeft er niets geïnstalleerd te worden en werkt de interface met een pc of Mac; Windows 11 wordt niet genoemd, en voor ASIO met lage latentie verwijst de pagina naar de gratis ASIO4ALL-driver.',
    pt: 'Segundo a página da Behringer da UCA202, não é preciso instalar nada e a interface funciona com PC ou Mac; o Windows 11 não é citado e, para ASIO de baixa latência, a página indica o driver gratuito ASIO4ALL.',
    tr: "Behringer'in UCA202 sayfasına göre hiçbir şey kurmak gerekmiyor, arayüz PC ve Mac ile çalışıyor; Windows 11 adıyla anılmıyor, düşük gecikmeli ASIO kullanımı için sayfa ücretsiz ASIO4ALL sürücüsünü gösteriyor.",
  },
  source: UCA202_SRC,
};

const uca202Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Behringer's UCA202 page says the interface works with a Mac without installing anything; no specific macOS version is named.",
    de: 'Laut Behringers Seite zum UCA202 funktioniert das Interface am Mac, ohne dass etwas installiert werden muss; eine bestimmte macOS-Version wird nicht genannt.',
    fr: "Selon la page Behringer de l'UCA202, l'interface fonctionne sur Mac sans rien installer ; aucune version précise de macOS n'est citée.",
    es: 'Según la página de Behringer de la UCA202, la interfaz funciona en Mac sin instalar nada; no se nombra ninguna versión concreta de macOS.',
    it: "Secondo la pagina Behringer della UCA202 l'interfaccia funziona su Mac senza installare nulla; non è indicata una versione specifica di macOS.",
    ja: 'Behringer の UCA202 ページでは、何もインストールせずに Mac で使えるとされています。具体的な macOS のバージョンは示されていません。',
    nl: 'Volgens Behringers pagina van de UCA202 werkt de interface op een Mac zonder iets te installeren; er wordt geen specifieke macOS-versie genoemd.',
    pt: 'Segundo a página da Behringer da UCA202, a interface funciona no Mac sem instalar nada; nenhuma versão específica do macOS é citada.',
    tr: "Behringer'in UCA202 sayfasına göre arayüz Mac'te hiçbir şey kurmadan çalışıyor; belirli bir macOS sürümü belirtilmiyor.",
  },
  source: UCA202_SRC,
};

// ---------------------------------------------------------------- Run

export const run20261231a: Device[] = [
  { slug: 'behringer-umc1820', type: 'audio', brand: 'Behringer', model: 'U-Phoria UMC1820', kind: AUDIO_KIND, reports: [umc1820W11, umc1820Mac] },
  { slug: 'behringer-uca202', type: 'audio', brand: 'Behringer', model: 'U-Control UCA202', kind: AUDIO_KIND, reports: [uca202W11, uca202Mac] },
];

export const run20261231aExtra: Record<string, Report[]> = {
  // Brother, Linux
  'brother-hl-2280dw': [brotherLinux('HL-2280DW', 'https://support.brother.com/g/b/downloadtop.aspx?c=ca&lang=en&prod=hl2280dw_us')],
  'brother-hl-2130': [brotherLinux('HL-2130', 'https://support.brother.com/g/b/downloadtop.aspx?c=gb&lang=en&prod=hl2130_all')],
  'brother-mfc-7860dw': [brotherLinux('MFC-7860DW', 'https://support.brother.com/g/b/downloadtop.aspx?c=us_ot&lang=en&prod=mfc7860dw_all')],
  'brother-hl-3170cdw': [brotherLinux('HL-3170CDW', 'https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=hl3170cdw_all')],
  'brother-mfc-j430w': [brotherLinux('MFC-J430W', 'https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=mfcj430w_all')],
  'brother-mfc-9970cdw': [brotherLinux('MFC-9970CDW', 'https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=mfc9970cdw_all')],
  // Brother, macOS
  'brother-dcp-1512e': [dcp1512eMac],
  // Canon
  'canon-imageclass-lbp6030w': [lbp6030wMac],
  'canon-pixma-mx492': [mx492Mac, mx490Linux('PIXMA MX492')],
  'canon-pixma-mx497': [mx490Linux('PIXMA MX497')],
  'canon-selphy-cp1500': [cp1500Mac],
  // Epson
  'epson-perfection-v600-photo': [v600Mac],
  'epson-workforce-ds-510': [epsondsLinux('WorkForce DS-510', 'Good')],
  'epson-workforce-ds-410': [epsondsLinux('WorkForce DS-410', 'Complete')],
  'epson-workforce-es-50': [epsondsLinux('WorkForce ES-50', 'Complete')],
  // Webcam
  'microsoft-lifecam-cinema': [lifecamCinemaLinux],
};
