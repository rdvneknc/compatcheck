// Run 2026-12-13c: Canon PIXMA models on macOS (Canon Asia's macOS compatibility list),
// two more Epson ink-tank printers on Windows 11 (Epson's official list),
// Roland audio interfaces (Roland's Windows / macOS compatibility tables),
// Logitech C925e / C930e webcams, plus HP DeskJet 2130 on Windows 11 and Canon MX922 on macOS.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND, WEBCAM_KIND, canonMacCups, canonMacUnsupported, canonPixma, epsonInkTank } from './devices-2026-12-13b';

export const INKJET_PRINTER: Localized<string> = { en: 'Inkjet printer', de: 'Tintenstrahldrucker', fr: 'Imprimante jet d\'encre', es: 'Impresora de inyección de tinta', it: 'Stampante a getto d\'inchiostro', ja: 'インクジェットプリンター', nl: 'Inkjetprinter', pt: 'Impressora jato de tinta', tr: 'Mürekkep püskürtmeli yazıcı' };
export const PHOTO_PRINTER: Localized<string> = { en: 'Photo inkjet printer (A3+)', de: 'Foto-Tintenstrahldrucker (A3+)', fr: 'Imprimante photo jet d\'encre (A3+)', es: 'Impresora fotográfica de inyección de tinta (A3+)', it: 'Stampante fotografica a getto d\'inchiostro (A3+)', ja: 'フォト用インクジェットプリンター（A3ノビ）', nl: 'Foto-inkjetprinter (A3+)', pt: 'Impressora fotográfica jato de tinta (A3+)', tr: 'Fotoğraf mürekkep püskürtmeli yazıcı (A3+)' };

// ---------------------------------------------------------------- Roland (official compatibility tables)

const ROLAND_WIN = { label: 'Roland: Compatibility with Windows', url: 'https://www.roland.com/us/support/support_news/25090811win1' };
const ROLAND_MAC = { label: 'Roland: Compatibility with macOS', url: 'https://www.roland.com/us/support/support_news/25090811m1/' };
const ROLAND_MAC_OLD = { label: 'Roland: Compatibility with macOS (four generations and earlier)', url: 'https://www.roland.com/au/support/support_news/25090811m2' };

export function rolandW11Driver(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Roland's Windows compatibility table rates the ${model} as fully compatible with Windows 11 once Roland's own driver from the ${model} support page is installed (not on ARM-based PCs).`,
      de: `Rolands Windows-Kompatibilitätstabelle stuft das ${model} unter Windows 11 als voll kompatibel ein, sobald Rolands eigener Treiber von der ${model}-Supportseite installiert ist (nicht auf ARM-PCs).`,
      fr: `Le tableau de compatibilité Windows de Roland considère la ${model} comme entièrement compatible avec Windows 11 une fois le pilote Roland de la page d'assistance ${model} installé (pas sur les PC ARM).`,
      es: `La tabla de compatibilidad con Windows de Roland califica la ${model} como totalmente compatible con Windows 11 tras instalar el controlador de Roland de la página de soporte de la ${model} (no en PC con ARM).`,
      it: `La tabella di compatibilità Windows di Roland indica la ${model} come pienamente compatibile con Windows 11 dopo aver installato il driver Roland dalla pagina di supporto della ${model} (non sui PC ARM).`,
      ja: `Roland の Windows 対応表では、${model} は ${model} のサポートページにある Roland 製ドライバーをインストールすれば Windows 11 に完全対応とされています（ARM 搭載 PC は対象外）。`,
      nl: `Rolands Windows-compatibiliteitstabel noemt de ${model} volledig compatibel met Windows 11 zodra Rolands eigen driver van de ${model}-supportpagina is geïnstalleerd (niet op ARM-pc's).`,
      pt: `A tabela de compatibilidade com Windows da Roland classifica a ${model} como totalmente compatível com o Windows 11 após instalar o driver da Roland da página de suporte da ${model} (não em PCs ARM).`,
      tr: `Roland'ın Windows uyumluluk tablosu, ${model} destek sayfasındaki Roland sürücüsü kurulduğunda ${model} modelini Windows 11 ile tam uyumlu gösteriyor (ARM tabanlı PC'ler hariç).`,
    },
    source: ROLAND_WIN,
    reported: '2026-10',
  };
}

export function rolandW11AutoDriver(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Roland lists the ${model} as fully compatible with Windows 11; its table notes that the driver is downloaded automatically when the interface is connected, and Roland's driver page is the fallback.`,
      de: `Roland führt das ${model} als voll kompatibel mit Windows 11; laut Tabelle wird der Treiber beim Anschließen automatisch geladen, ansonsten gibt es ihn auf Rolands Treiberseite.`,
      fr: `Roland indique la ${model} comme entièrement compatible avec Windows 11 ; son tableau précise que le pilote se télécharge automatiquement à la connexion, sinon il est sur la page de pilotes Roland.`,
      es: `Roland indica que la ${model} es totalmente compatible con Windows 11; su tabla señala que el controlador se descarga automáticamente al conectarla y, si no, está en la página de controladores de Roland.`,
      it: `Roland indica la ${model} come pienamente compatibile con Windows 11; la tabella precisa che il driver viene scaricato automaticamente al collegamento, altrimenti si trova nella pagina driver di Roland.`,
      ja: `Roland は ${model} を Windows 11 に完全対応としています。対応表によると接続時にドライバーが自動でダウンロードされ、うまくいかない場合は Roland のドライバーページから入手できます。`,
      nl: `Roland noemt de ${model} volledig compatibel met Windows 11; volgens de tabel wordt de driver bij het aansluiten automatisch gedownload, anders staat hij op Rolands driverpagina.`,
      pt: `A Roland lista a ${model} como totalmente compatível com o Windows 11; a tabela indica que o driver é baixado automaticamente ao conectar a interface e, se não for, está na página de drivers da Roland.`,
      tr: `Roland, ${model} modelini Windows 11 ile tam uyumlu gösteriyor; tabloya göre sürücü cihaz bağlanınca otomatik indiriliyor, olmazsa Roland'ın sürücü sayfasında bulunuyor.`,
    },
    source: ROLAND_WIN,
    reported: '2026-10',
  };
}

export function rubixMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Roland's macOS table marks the ${model} as fully compatible with macOS 26 Tahoe and 15 Sequoia using the driver built into macOS, so nothing needs to be installed.`,
      de: `Rolands macOS-Tabelle führt das ${model} unter macOS 26 Tahoe und 15 Sequoia mit dem in macOS integrierten Treiber als voll kompatibel; es muss nichts installiert werden.`,
      fr: `Le tableau macOS de Roland indique la ${model} comme entièrement compatible avec macOS 26 Tahoe et 15 Sequoia grâce au pilote intégré à macOS : rien à installer.`,
      es: `La tabla de macOS de Roland marca la ${model} como totalmente compatible con macOS 26 Tahoe y 15 Sequoia con el controlador integrado en macOS, así que no hay que instalar nada.`,
      it: `La tabella macOS di Roland indica la ${model} come pienamente compatibile con macOS 26 Tahoe e 15 Sequoia tramite il driver integrato in macOS: non serve installare nulla.`,
      ja: `Roland の macOS 対応表では、${model} は macOS 標準ドライバーで macOS 26 Tahoe・15 Sequoia に完全対応とされており、追加のインストールは不要です。`,
      nl: `Rolands macOS-tabel noemt de ${model} volledig compatibel met macOS 26 Tahoe en 15 Sequoia via de ingebouwde macOS-driver; er hoeft niets geïnstalleerd te worden.`,
      pt: `A tabela de macOS da Roland marca a ${model} como totalmente compatível com o macOS 26 Tahoe e 15 Sequoia usando o driver integrado do macOS, sem precisar instalar nada.`,
      tr: `Roland'ın macOS tablosu ${model} modelini macOS'un yerleşik sürücüsüyle macOS 26 Tahoe ve 15 Sequoia'da tam uyumlu gösteriyor; bir şey kurmak gerekmiyor.`,
    },
    source: ROLAND_MAC,
    reported: '2026-11',
  };
}

const quadCaptureMac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'Roland\'s macOS table for older products gives the QUAD-CAPTURE no support on macOS 14 Sonoma or later (including 15 and 26); the newest version it covers is macOS 13 Ventura, and only with limited functionality.',
    de: 'Rolands macOS-Tabelle für ältere Produkte sieht für das QUAD-CAPTURE ab macOS 14 Sonoma (auch 15 und 26) keine Unterstützung vor; zuletzt abgedeckt ist macOS 13 Ventura, und auch das nur eingeschränkt.',
    fr: 'Le tableau macOS de Roland pour les anciens produits n\'indique aucune prise en charge de la QUAD-CAPTURE à partir de macOS 14 Sonoma (15 et 26 compris) ; la dernière version couverte est macOS 13 Ventura, avec des fonctions limitées.',
    es: 'La tabla de macOS de Roland para productos antiguos no da soporte a la QUAD-CAPTURE en macOS 14 Sonoma ni posteriores (incluidos 15 y 26); la última versión cubierta es macOS 13 Ventura, y solo con funciones limitadas.',
    it: 'La tabella macOS di Roland per i prodotti meno recenti non prevede supporto per la QUAD-CAPTURE da macOS 14 Sonoma in poi (compresi 15 e 26); l\'ultima versione coperta è macOS 13 Ventura, e solo con funzioni limitate.',
    ja: 'Roland の旧製品向け macOS 対応表では、QUAD-CAPTURE は macOS 14 Sonoma 以降（15・26 を含む）に対応しておらず、最後に記載があるのは機能制限付きの macOS 13 Ventura です。',
    nl: 'Rolands macOS-tabel voor oudere producten geeft de QUAD-CAPTURE geen ondersteuning op macOS 14 Sonoma of nieuwer (ook 15 en 26); de nieuwste vermelde versie is macOS 13 Ventura, en dan nog beperkt.',
    pt: 'A tabela de macOS da Roland para produtos antigos não dá suporte à QUAD-CAPTURE no macOS 14 Sonoma ou posterior (incluindo 15 e 26); a versão mais recente coberta é o macOS 13 Ventura, e só com funções limitadas.',
    tr: 'Roland\'ın eski ürünler için macOS tablosu QUAD-CAPTURE\'a macOS 14 Sonoma ve sonrasında (15 ve 26 dahil) destek vermiyor; kapsanan en yeni sürüm macOS 13 Ventura ve o da kısıtlı işlevle.',
  },
  source: ROLAND_MAC_OLD,
  reported: '2026-11',
};

const ua25exW11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: 'Roland\'s Windows table marks the UA-25EX as not compatible with Windows 11, with no plans to support it; Roland\'s driver covers Windows 10 only.',
    de: 'Rolands Windows-Tabelle führt das UA-25EX als nicht kompatibel mit Windows 11, ohne geplante Unterstützung; Rolands Treiber deckt nur Windows 10 ab.',
    fr: 'Le tableau Windows de Roland indique l\'UA-25EX comme non compatible avec Windows 11, sans prise en charge prévue ; le pilote Roland ne couvre que Windows 10.',
    es: 'La tabla de Windows de Roland marca la UA-25EX como no compatible con Windows 11 y sin planes de soporte; el controlador de Roland solo cubre Windows 10.',
    it: 'La tabella Windows di Roland indica la UA-25EX come non compatibile con Windows 11, senza supporto previsto; il driver Roland copre solo Windows 10.',
    ja: 'Roland の Windows 対応表では、UA-25EX は Windows 11 非対応で今後の対応予定もなく、Roland のドライバーは Windows 10 までとされています。',
    nl: 'Rolands Windows-tabel noemt de UA-25EX niet compatibel met Windows 11, zonder plannen voor ondersteuning; Rolands driver dekt alleen Windows 10.',
    pt: 'A tabela de Windows da Roland marca a UA-25EX como incompatível com o Windows 11, sem planos de suporte; o driver da Roland cobre só o Windows 10.',
    tr: 'Roland\'ın Windows tablosu UA-25EX\'i Windows 11 ile uyumsuz gösteriyor ve destek planı yok; Roland sürücüsü yalnızca Windows 10\'u kapsıyor.',
  },
  source: ROLAND_WIN,
  reported: '2026-10',
};

// ---------------------------------------------------------------- Logitech business webcams

const LOGI_W11 = { label: 'Logitech: business devices compatible with Windows 11', url: 'https://hub.sync.logitech.com/zonewireless/post/logitech-business-personal-workspace-devices-compatible-with-windows-11-CT3WWkmyjw3ChCM' };
const LOGI_REQ = { label: 'Logitech: C925e / C930e compatibility and system requirements', url: 'https://hub.sync.logitech.com/c925e/post/compatibility-and-system-requirements-dndF6e9Q3kDqO6t' };

function logiW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Logitech names the ${model} in its list of business webcams compatible with Windows 11; it is a standard UVC camera that Windows uses without an extra driver.`,
      de: `Logitech nennt die ${model} in seiner Liste der mit Windows 11 kompatiblen Business-Webcams; als Standard-UVC-Kamera nutzt Windows sie ohne zusätzlichen Treiber.`,
      fr: `Logitech cite la ${model} dans sa liste de webcams professionnelles compatibles avec Windows 11 ; c'est une caméra UVC standard que Windows utilise sans pilote supplémentaire.`,
      es: `Logitech incluye la ${model} en su lista de webcams profesionales compatibles con Windows 11; es una cámara UVC estándar que Windows usa sin controlador adicional.`,
      it: `Logitech include la ${model} nell'elenco delle webcam business compatibili con Windows 11; è una videocamera UVC standard che Windows usa senza driver aggiuntivi.`,
      ja: `Logitech は ${model} を Windows 11 対応ビジネス向けウェブカメラの一覧に挙げています。標準的な UVC カメラなので、追加ドライバーなしで Windows から使えます。`,
      nl: `Logitech noemt de ${model} in zijn lijst met zakelijke webcams die compatibel zijn met Windows 11; het is een standaard UVC-camera die Windows zonder extra driver gebruikt.`,
      pt: `A Logitech inclui a ${model} na lista de webcams empresariais compatíveis com o Windows 11; é uma câmera UVC padrão que o Windows usa sem driver adicional.`,
      tr: `Logitech, ${model} modelini Windows 11 uyumlu iş web kameraları listesinde sayıyor; standart bir UVC kamera olduğu için Windows ek sürücü olmadan kullanıyor.`,
    },
    source: LOGI_W11,
    reported: '2024-06',
  };
}

function logiMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Logitech's system requirements for the ${model} list macOS 10.7 or later and say the camera uses the UVC standard, so macOS works with it without any extra software.`,
      de: `Logitechs Systemanforderungen für die ${model} nennen macOS 10.7 oder neuer; die Kamera nutzt den UVC-Standard, sodass macOS sie ohne zusätzliche Software verwendet.`,
      fr: `La configuration requise de Logitech pour la ${model} indique macOS 10.7 ou ultérieur et précise que la caméra suit la norme UVC : macOS l'utilise sans logiciel supplémentaire.`,
      es: `Los requisitos de sistema de Logitech para la ${model} indican macOS 10.7 o posterior y que la cámara usa el estándar UVC, así que macOS la usa sin software adicional.`,
      it: `I requisiti di sistema di Logitech per la ${model} indicano macOS 10.7 o successivo e che la videocamera usa lo standard UVC, quindi macOS la usa senza software aggiuntivo.`,
      ja: `Logitech の ${model} の動作環境には macOS 10.7 以降と記載され、UVC 規格のカメラなので追加ソフトなしで macOS から使えるとされています。`,
      nl: `Logitechs systeemvereisten voor de ${model} noemen macOS 10.7 of nieuwer en zeggen dat de camera de UVC-standaard gebruikt, dus macOS werkt ermee zonder extra software.`,
      pt: `Os requisitos de sistema da Logitech para a ${model} indicam macOS 10.7 ou posterior e que a câmera usa o padrão UVC, então o macOS a usa sem software adicional.`,
      tr: `Logitech'in ${model} sistem gereksinimleri macOS 10.7 ve sonrasını listeliyor; kamera UVC standardını kullandığı için macOS ek yazılım olmadan çalıştırıyor.`,
    },
    source: LOGI_REQ,
    reported: '2024-10',
  };
}

// ---------------------------------------------------------------- Extra reports for existing devices

const deskjet2130W11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'In an HP Community thread, a DeskJet 2132 owner on Windows 11 who could scan but not print got printing working by installing the full "Print and Scan Driver" for the DeskJet 2130 series from HP\'s support site.',
    de: 'In einem HP-Community-Thread konnte ein DeskJet-2132-Besitzer unter Windows 11 scannen, aber nicht drucken; nach Installation des vollständigen „Print and Scan Driver“ für die DeskJet-2130-Serie von HPs Support-Website druckte er wieder.',
    fr: 'Dans un fil de la communauté HP, un utilisateur de DeskJet 2132 sous Windows 11 qui pouvait numériser mais pas imprimer a retrouvé l\'impression en installant le « Print and Scan Driver » complet de la série DeskJet 2130 depuis le site d\'assistance HP.',
    es: 'En un hilo de la comunidad de HP, un usuario de DeskJet 2132 con Windows 11 que podía escanear pero no imprimir logró imprimir instalando el «Print and Scan Driver» completo de la serie DeskJet 2130 desde el sitio de soporte de HP.',
    it: 'In una discussione della community HP, un utente di DeskJet 2132 con Windows 11 che poteva scansionare ma non stampare ha risolto installando il «Print and Scan Driver» completo della serie DeskJet 2130 dal sito di supporto HP.',
    ja: 'HP コミュニティのスレッドで、Windows 11 でスキャンはできても印刷できなかった DeskJet 2132 のユーザーが、HP サポートサイトから DeskJet 2130 シリーズ用のフル機能「Print and Scan Driver」を入れて印刷できるようになりました。',
    nl: 'In een HP Community-topic kon een DeskJet 2132-gebruiker op Windows 11 wel scannen maar niet printen; met de volledige "Print and Scan Driver" voor de DeskJet 2130-serie van HP\'s supportsite werkte printen weer.',
    pt: 'Num tópico da HP Community, um usuário de DeskJet 2132 no Windows 11 que digitalizava mas não imprimia voltou a imprimir instalando o "Print and Scan Driver" completo da série DeskJet 2130 no site de suporte da HP.',
    tr: 'Bir HP Community başlığında Windows 11\'de tarama yapabilen ama yazdıramayan bir DeskJet 2132 kullanıcısı, HP destek sitesinden DeskJet 2130 serisinin tam "Print and Scan Driver" paketini kurunca yazdırabildi.',
  },
  steps: {
    en: ['On HP\'s support site, open the drivers page for the DeskJet 2130 All-in-One series and choose Windows 11.', 'Download and run the full "Print and Scan Driver" package.', 'If the installer cannot find the printer during setup, skip that step and try printing a document; that is what worked in the thread.'],
    de: ['Auf HPs Support-Website die Treiberseite der DeskJet-2130-All-in-One-Serie öffnen und Windows 11 wählen.', 'Das vollständige Paket „Print and Scan Driver“ herunterladen und ausführen.', 'Findet das Installationsprogramm den Drucker nicht, diesen Schritt überspringen und ein Dokument drucken; so hat es im Thread funktioniert.'],
    fr: ['Sur le site d\'assistance HP, ouvrez la page des pilotes de la série DeskJet 2130 All-in-One et choisissez Windows 11.', 'Téléchargez et lancez le paquet complet « Print and Scan Driver ».', 'Si l\'installateur ne trouve pas l\'imprimante pendant la configuration, passez cette étape et essayez d\'imprimer un document ; c\'est ce qui a fonctionné dans le fil.'],
    es: ['En el sitio de soporte de HP, abre la página de controladores de la serie DeskJet 2130 All-in-One y elige Windows 11.', 'Descarga y ejecuta el paquete completo «Print and Scan Driver».', 'Si el instalador no encuentra la impresora durante la configuración, omite ese paso e intenta imprimir un documento; eso es lo que funcionó en el hilo.'],
    it: ['Sul sito di supporto HP apri la pagina driver della serie DeskJet 2130 All-in-One e scegli Windows 11.', 'Scarica ed esegui il pacchetto completo «Print and Scan Driver».', 'Se il programma di installazione non trova la stampante durante la configurazione, salta quel passaggio e prova a stampare un documento: è ciò che ha funzionato nella discussione.'],
    ja: ['HP サポートサイトで DeskJet 2130 All-in-One シリーズのドライバーページを開き、Windows 11 を選びます。', 'フル機能の「Print and Scan Driver」パッケージをダウンロードして実行します。', 'セットアップ中にプリンターが見つからない場合はその手順をスキップし、文書を印刷してみます（スレッドではこれで印刷できました）。'],
    nl: ['Open op HP\'s supportsite de driverpagina van de DeskJet 2130 All-in-One-serie en kies Windows 11.', 'Download en start het volledige pakket "Print and Scan Driver".', 'Vindt het installatieprogramma de printer niet tijdens de setup, sla die stap dan over en probeer een document te printen; zo werkte het in het topic.'],
    pt: ['No site de suporte da HP, abra a página de drivers da série DeskJet 2130 All-in-One e escolha Windows 11.', 'Baixe e execute o pacote completo "Print and Scan Driver".', 'Se o instalador não encontrar a impressora durante a configuração, pule essa etapa e tente imprimir um documento; foi o que funcionou no tópico.'],
    tr: ['HP destek sitesinde DeskJet 2130 All-in-One serisinin sürücü sayfasını açıp Windows 11\'i seç.', 'Tam "Print and Scan Driver" paketini indirip çalıştır.', 'Kurulum sırasında yazıcı bulunamazsa o adımı atla ve bir belge yazdırmayı dene; başlıkta işe yarayan buydu.'],
  },
  source: { label: 'HP Community: Windows 11 and cannot get driver for HP Deskjet 2132', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/Windows-11-OS-and-cannot-get-driver-for-HP-Deskjet-2132/m-p/8459794' },
  reported: '2022-08',
};

const mx922Mac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: 'After updating to macOS 15 Sequoia, an MX922 owner could still print over Wi-Fi but could no longer scan; a Canon product expert replied that the MX922 is not compatible with current macOS and offered no software fix.',
    de: 'Nach dem Update auf macOS 15 Sequoia konnte ein MX922-Besitzer weiter per WLAN drucken, aber nicht mehr scannen; ein Canon-Produktexperte antwortete, der MX922 sei mit aktuellem macOS nicht kompatibel, und nannte keine Softwarelösung.',
    fr: 'Après la mise à jour vers macOS 15 Sequoia, un utilisateur de MX922 pouvait encore imprimer en Wi-Fi mais plus numériser ; un expert produit Canon a répondu que la MX922 n\'est pas compatible avec le macOS actuel, sans solution logicielle.',
    es: 'Tras actualizar a macOS 15 Sequoia, un usuario de MX922 seguía imprimiendo por Wi-Fi pero ya no podía escanear; un experto de producto de Canon respondió que la MX922 no es compatible con el macOS actual y no ofreció solución de software.',
    it: 'Dopo l\'aggiornamento a macOS 15 Sequoia, un utente di MX922 riusciva ancora a stampare via Wi-Fi ma non più a scansionare; un esperto di prodotto Canon ha risposto che la MX922 non è compatibile con l\'attuale macOS, senza soluzioni software.',
    ja: 'macOS 15 Sequoia にアップデートした MX922 のユーザーは Wi-Fi 経由の印刷はできたもののスキャンができなくなり、Canon の製品エキスパートは MX922 は現行 macOS 非対応と回答し、ソフトウェアでの解決策は示しませんでした。',
    nl: 'Na de update naar macOS 15 Sequoia kon een MX922-gebruiker nog via wifi printen maar niet meer scannen; een Canon-productexpert antwoordde dat de MX922 niet compatibel is met de huidige macOS en gaf geen softwareoplossing.',
    pt: 'Após atualizar para o macOS 15 Sequoia, um usuário da MX922 ainda imprimia por Wi-Fi, mas não digitalizava mais; um especialista da Canon respondeu que a MX922 não é compatível com o macOS atual e não ofereceu solução de software.',
    tr: 'macOS 15 Sequoia\'ya güncelledikten sonra bir MX922 kullanıcısı Wi-Fi ile yazdırabildi ama artık tarama yapamadı; bir Canon ürün uzmanı MX922\'nin güncel macOS ile uyumlu olmadığını söyledi ve yazılımsal bir çözüm sunmadı.',
  },
  source: { label: 'Canon Community: PIXMA MX922 won\'t scan on macOS 15.1.1', url: 'https://community.usa.canon.com/t5/Desktop-Inkjet-Printers/PIXMA-MX922-won-t-scan-on-macOS-15-1-1/td-p/518777' },
  reported: '2024-12',
};

// ---------------------------------------------------------------- Export

export const run20261213c: Device[] = [
  canonPixma('canon-pixma-mg2570', 'PIXMA MG2570', canonMacCups('PIXMA MG2570')),
  canonPixma('canon-pixma-mg3070', 'PIXMA MG3070', canonMacCups('PIXMA MG3070')),
  canonPixma('canon-pixma-mg3570', 'PIXMA MG3570', canonMacUnsupported('PIXMA MG3570')),
  { slug: 'canon-pixma-ip2870', type: 'printers', brand: 'Canon', model: 'PIXMA iP2870', kind: INKJET_PRINTER, reports: [canonMacUnsupported('PIXMA iP2870')] },
  { slug: 'canon-pixma-pro-100', type: 'printers', brand: 'Canon', model: 'PIXMA PRO-100', kind: PHOTO_PRINTER, reports: [canonMacCups('PIXMA PRO-100')] },
  epsonInkTank('epson-l380', 'L380'),
  epsonInkTank('epson-l4150', 'L4150'),
  { slug: 'roland-rubix22', type: 'audio', brand: 'Roland', model: 'Rubix22', kind: AUDIO_KIND, reports: [rolandW11Driver('Rubix22'), rubixMac('Rubix22')] },
  { slug: 'roland-rubix24', type: 'audio', brand: 'Roland', model: 'Rubix24', kind: AUDIO_KIND, reports: [rolandW11Driver('Rubix24'), rubixMac('Rubix24')] },
  { slug: 'roland-quad-capture', type: 'audio', brand: 'Roland', model: 'QUAD-CAPTURE (UA-55)', kind: AUDIO_KIND, reports: [rolandW11AutoDriver('QUAD-CAPTURE'), quadCaptureMac] },
  { slug: 'roland-duo-capture-ex', type: 'audio', brand: 'Roland', model: 'DUO-CAPTURE EX (UA-22)', kind: AUDIO_KIND, reports: [rolandW11AutoDriver('DUO-CAPTURE EX')] },
  { slug: 'roland-ua-25ex', type: 'audio', brand: 'Roland', model: 'UA-25EX', kind: AUDIO_KIND, reports: [ua25exW11] },
  { slug: 'logitech-c925e', type: 'webcams', brand: 'Logitech', model: 'C925e', kind: WEBCAM_KIND, reports: [logiW11('C925e'), logiMac('C925e')] },
  { slug: 'logitech-c930e', type: 'webcams', brand: 'Logitech', model: 'C930e', kind: WEBCAM_KIND, reports: [logiW11('C930e'), logiMac('C930e')] },
];

export const run20261213cExtra: Record<string, Report[]> = {
  'hp-deskjet-2130': [deskjet2130W11],
  'canon-pixma-mx922': [mx922Mac],
};
