// Reusable report builders for facts that come from one authoritative list.
// Each builder only restates what the source says, in all 9 languages.

import type { Localized, Report } from './devices';

const SANE_URL = 'http://www.sane-project.org/sane-mfgs.html';
const SANE_LABEL = 'SANE project: supported scanners (v1.2.1)';

type SaneRating = 'complete' | 'good' | 'basic' | 'minimal' | 'unsupported';

const ratingWord: Record<SaneRating, Localized<string>> = {
  complete: { en: 'complete', de: 'vollständig', fr: 'complet', es: 'completo', it: 'completo', ja: '完全', nl: 'volledig', pt: 'completo', tr: 'tam' },
  good: { en: 'good', de: 'gut', fr: 'bon', es: 'bueno', it: 'buono', ja: '良好', nl: 'goed', pt: 'bom', tr: 'iyi' },
  basic: { en: 'basic', de: 'grundlegend', fr: 'basique', es: 'básico', it: 'di base', ja: '基本', nl: 'basis', pt: 'básico', tr: 'temel' },
  minimal: { en: 'minimal', de: 'minimal', fr: 'minimal', es: 'mínimo', it: 'minimo', ja: '最小限', nl: 'minimaal', pt: 'mínimo', tr: 'asgari' },
  unsupported: { en: 'unsupported', de: 'nicht unterstützt', fr: 'non pris en charge', es: 'no compatible', it: 'non supportato', ja: '非対応', nl: 'niet ondersteund', pt: 'não suportado', tr: 'desteklenmiyor' },
};

const linuxSteps: Localized<string[]> = {
  en: ['Connect the scanner by USB.', 'Open a scanning app such as Document Scanner (Simple Scan) or XSane. The scanner should appear on its own.', 'If it does not, install the "sane-utils" package and run "scanimage -L" in a terminal to check that it is detected.'],
  de: ['Schließe den Scanner per USB an.', 'Öffne eine Scan-App wie Dokumentenscanner (Simple Scan) oder XSane. Der Scanner sollte automatisch erscheinen.', 'Falls nicht, installiere das Paket „sane-utils“ und führe im Terminal „scanimage -L“ aus, um zu prüfen, ob er erkannt wird.'],
  fr: ['Branchez le scanner en USB.', "Ouvrez une application de numérisation comme Numériseur de documents (Simple Scan) ou XSane. Le scanner devrait apparaître tout seul.", "Sinon, installez le paquet « sane-utils » et lancez « scanimage -L » dans un terminal pour vérifier qu'il est détecté."],
  es: ['Conecta el escáner por USB.', 'Abre una aplicación de escaneo como Escáner de documentos (Simple Scan) o XSane. El escáner debería aparecer solo.', 'Si no aparece, instala el paquete «sane-utils» y ejecuta «scanimage -L» en una terminal para comprobar que se detecta.'],
  it: ['Collega lo scanner via USB.', "Apri un'app di scansione come Scanner documenti (Simple Scan) o XSane. Lo scanner dovrebbe comparire da solo.", 'In caso contrario, installa il pacchetto "sane-utils" ed esegui "scanimage -L" in un terminale per verificare che venga rilevato.'],
  ja: ['スキャナーを USB で接続します。', 'ドキュメントスキャナー（Simple Scan）や XSane などのスキャンアプリを開きます。スキャナーは自動的に表示されるはずです。', '表示されない場合は「sane-utils」パッケージをインストールし、端末で「scanimage -L」を実行して認識されているか確認します。'],
  nl: ['Sluit de scanner aan via USB.', 'Open een scan-app zoals Documentscanner (Simple Scan) of XSane. De scanner zou vanzelf moeten verschijnen.', 'Zo niet, installeer dan het pakket "sane-utils" en voer "scanimage -L" uit in een terminal om te controleren of hij wordt herkend.'],
  pt: ['Ligue o scanner por USB.', 'Abra um aplicativo de digitalização como Digitalizador de documentos (Simple Scan) ou XSane. O scanner deve aparecer sozinho.', 'Se não aparecer, instale o pacote "sane-utils" e execute "scanimage -L" num terminal para verificar se é detectado.'],
  tr: ['Tarayıcıyı USB ile bağla.', 'Belge Tarayıcı (Simple Scan) veya XSane gibi bir tarama uygulaması aç. Tarayıcı kendiliğinden görünmeli.', 'Görünmezse "sane-utils" paketini kur ve terminalde "scanimage -L" çalıştırarak tanınıp tanınmadığını kontrol et.'],
};

/** Linux report taken from the SANE project's official support list. */
export function saneLinux(backend: string, rating: SaneRating): Report {
  const r = (l: keyof typeof ratingWord.complete) => ratingWord[rating][l] ?? ratingWord[rating].en;
  if (rating === 'unsupported') {
    return {
      system: 'linux',
      status: 'broken',
      summary: {
        en: `The SANE project lists this scanner as unsupported, so standard Linux scanning apps cannot use it.`,
        de: `Das SANE-Projekt führt diesen Scanner als nicht unterstützt; gängige Linux-Scan-Apps können ihn daher nicht nutzen.`,
        fr: `Le projet SANE indique ce scanner comme non pris en charge : les applications de numérisation Linux habituelles ne peuvent pas l'utiliser.`,
        es: `El proyecto SANE indica que este escáner no es compatible, así que las aplicaciones de escaneo habituales de Linux no pueden usarlo.`,
        it: `Il progetto SANE indica questo scanner come non supportato, quindi le normali app di scansione Linux non possono usarlo.`,
        ja: `SANE プロジェクトではこのスキャナーは非対応とされており、一般的な Linux のスキャンアプリでは使えません。`,
        nl: `Het SANE-project vermeldt deze scanner als niet ondersteund, dus gangbare Linux-scanapps kunnen hem niet gebruiken.`,
        pt: `O projeto SANE indica este scanner como não suportado, por isso os aplicativos de digitalização comuns do Linux não o conseguem usar.`,
        tr: `SANE projesi bu tarayıcıyı desteklenmiyor olarak listeliyor; bu yüzden standart Linux tarama uygulamaları onu kullanamıyor.`,
      },
      source: { label: SANE_LABEL, url: SANE_URL },
    };
  }
  const full = rating === 'complete' || rating === 'good';
  return {
    system: 'linux',
    status: full ? 'works' : 'partial',
    summary: full
      ? {
          en: `Supported out of the box by the SANE "${backend}" driver that ships with most Linux distributions (rated "${r('en')}").`,
          de: `Wird direkt vom SANE-Treiber „${backend}“ unterstützt, der in den meisten Linux-Distributionen enthalten ist (Bewertung „${r('de')}“).`,
          fr: `Pris en charge d'emblée par le pilote SANE « ${backend} », inclus dans la plupart des distributions Linux (niveau « ${r('fr')} »).`,
          es: `Compatible de serie con el controlador SANE «${backend}», incluido en la mayoría de distribuciones Linux (valoración «${r('es')}»).`,
          it: `Supportato senza configurazione dal driver SANE "${backend}", incluso nella maggior parte delle distribuzioni Linux (valutazione "${r('it')}").`,
          ja: `ほとんどの Linux ディストリビューションに含まれる SANE の「${backend}」ドライバーで、そのまま使えます（評価：「${r('ja')}」）。`,
          nl: `Werkt direct met de SANE-driver "${backend}" die bij de meeste Linux-distributies zit (beoordeling "${r('nl')}").`,
          pt: `Suportado de imediato pelo driver SANE "${backend}", incluído na maioria das distribuições Linux (classificação "${r('pt')}").`,
          tr: `Çoğu Linux dağıtımında hazır gelen SANE "${backend}" sürücüsüyle kurulum gerekmeden destekleniyor (değerlendirme: "${r('tr')}").`,
        }
      : {
          en: `The SANE "${backend}" driver supports it, but only at a "${r('en')}" level: scanning works, some features may be missing.`,
          de: `Der SANE-Treiber „${backend}“ unterstützt ihn nur auf Stufe „${r('de')}“: Scannen funktioniert, manche Funktionen fehlen eventuell.`,
          fr: `Le pilote SANE « ${backend} » le prend en charge, mais seulement au niveau « ${r('fr')} » : la numérisation fonctionne, certaines fonctions peuvent manquer.`,
          es: `El controlador SANE «${backend}» lo admite, pero solo a nivel «${r('es')}»: escanea, aunque pueden faltar algunas funciones.`,
          it: `Il driver SANE "${backend}" lo supporta, ma solo a livello "${r('it')}": la scansione funziona, alcune funzioni potrebbero mancare.`,
          ja: `SANE の「${backend}」ドライバーで対応していますが、評価は「${r('ja')}」です。スキャンはできますが、一部の機能は使えない場合があります。`,
          nl: `De SANE-driver "${backend}" ondersteunt hem, maar alleen op niveau "${r('nl')}": scannen werkt, sommige functies kunnen ontbreken.`,
          pt: `O driver SANE "${backend}" suporta-o, mas apenas em nível "${r('pt')}": a digitalização funciona, algumas funções podem faltar.`,
          tr: `SANE "${backend}" sürücüsü destekliyor ama yalnızca "${r('tr')}" düzeyde: tarama çalışıyor, bazı özellikler eksik olabilir.`,
        },
    steps: linuxSteps,
    source: { label: SANE_LABEL, url: SANE_URL },
  };
}

/** Windows 11: HP says the model is not supported and has no driver. */
export function hpNoWin11(url: string, reported?: string): Report {
  return {
    system: 'windows-11',
    status: 'broken',
    summary: {
      en: 'Not supported on Windows 11: HP offers no Windows 11 driver for this model and it is not on HP\'s list of compatible printers.',
      de: 'Unter Windows 11 nicht unterstützt: HP bietet für dieses Modell keinen Windows-11-Treiber an, und es steht nicht auf HPs Liste kompatibler Drucker.',
      fr: "Non pris en charge sous Windows 11 : HP ne propose aucun pilote Windows 11 pour ce modèle, absent de sa liste d'imprimantes compatibles.",
      es: 'No compatible con Windows 11: HP no ofrece controlador de Windows 11 para este modelo y no figura en su lista de impresoras compatibles.',
      it: "Non supportata su Windows 11: HP non offre driver per Windows 11 per questo modello, che non compare nell'elenco delle stampanti compatibili.",
      ja: 'Windows 11 には非対応です。HP はこの機種の Windows 11 用ドライバーを提供しておらず、互換プリンター一覧にも載っていません。',
      nl: 'Niet ondersteund op Windows 11: HP biedt geen Windows 11-driver voor dit model en het staat niet op HP\'s lijst met compatibele printers.',
      pt: 'Não suportada no Windows 11: a HP não oferece driver de Windows 11 para este modelo e ele não consta da lista de impressoras compatíveis.',
      tr: 'Windows 11\'de desteklenmiyor: HP bu model için Windows 11 sürücüsü sunmuyor ve model HP\'nin uyumlu yazıcılar listesinde yok.',
    },
    source: { label: 'HP Support Community', url },
    reported,
  };
}

/** Windows 11: manufacturer's own support page lists Windows 11 downloads. */
export function officialWin11(label: string, url: string): Report {
  return {
    system: 'windows-11',
    status: 'works',
    summary: {
      en: 'The manufacturer\'s support page offers Windows 11 downloads for this model, so install the driver from there.',
      de: 'Die Support-Seite des Herstellers bietet Downloads für Windows 11 an – installiere den Treiber von dort.',
      fr: "La page d'assistance du fabricant propose des téléchargements pour Windows 11 : installez le pilote depuis cette page.",
      es: 'La página de soporte del fabricante ofrece descargas para Windows 11, así que instala el controlador desde allí.',
      it: 'La pagina di supporto del produttore offre download per Windows 11: installa il driver da lì.',
      ja: 'メーカーのサポートページに Windows 11 用のダウンロードがあるので、そこからドライバーをインストールしてください。',
      nl: 'De supportpagina van de fabrikant biedt downloads voor Windows 11; installeer de driver vandaar.',
      pt: 'A página de suporte do fabricante oferece downloads para Windows 11; instale o driver a partir dela.',
      tr: 'Üreticinin destek sayfasında bu model için Windows 11 indirmeleri var; sürücüyü oradan kur.',
    },
    source: { label, url },
  };
}

// ---------------------------------------------------------------- Linux printers

const HPLIP_URL = 'https://developers.hp.com/hp-linux-imaging-and-printing/supported_devices/index';
const HPLIP_LABEL = 'HP Linux Imaging and Printing (HPLIP 3.23.12): supported devices';

const hplipSteps: Localized<string[]> = {
  en: ['Connect the printer by USB or network.', 'Open Settings › Printers (or the CUPS page at localhost:631) and add it. It is usually found automatically.', 'If not, install the "hplip" package and run "hp-setup" in a terminal.'],
  de: ['Schließe den Drucker per USB oder Netzwerk an.', 'Öffne Einstellungen › Drucker (oder die CUPS-Seite unter localhost:631) und füge ihn hinzu. Meist wird er automatisch gefunden.', 'Falls nicht, installiere das Paket „hplip“ und führe im Terminal „hp-setup“ aus.'],
  fr: ["Branchez l'imprimante en USB ou sur le réseau.", "Ouvrez Paramètres › Imprimantes (ou la page CUPS localhost:631) et ajoutez-la. Elle est en général détectée automatiquement.", 'Sinon, installez le paquet « hplip » et lancez « hp-setup » dans un terminal.'],
  es: ['Conecta la impresora por USB o red.', 'Abre Configuración › Impresoras (o la página de CUPS en localhost:631) y añádela. Normalmente se detecta sola.', 'Si no, instala el paquete «hplip» y ejecuta «hp-setup» en una terminal.'],
  it: ['Collega la stampante via USB o rete.', 'Apri Impostazioni › Stampanti (o la pagina CUPS su localhost:631) e aggiungila. Di solito viene trovata automaticamente.', 'In caso contrario, installa il pacchetto "hplip" ed esegui "hp-setup" in un terminale.'],
  ja: ['プリンターを USB またはネットワークで接続します。', '設定 › プリンター（または localhost:631 の CUPS 画面）で追加します。通常は自動的に見つかります。', '見つからない場合は「hplip」パッケージをインストールし、端末で「hp-setup」を実行します。'],
  nl: ['Sluit de printer aan via USB of netwerk.', 'Open Instellingen › Printers (of de CUPS-pagina op localhost:631) en voeg hem toe. Meestal wordt hij automatisch gevonden.', 'Zo niet, installeer het pakket "hplip" en voer "hp-setup" uit in een terminal.'],
  pt: ['Ligue a impressora por USB ou rede.', 'Abra Definições › Impressoras (ou a página do CUPS em localhost:631) e adicione-a. Normalmente é encontrada automaticamente.', 'Se não for, instale o pacote "hplip" e execute "hp-setup" num terminal.'],
  tr: ['Yazıcıyı USB veya ağ üzerinden bağla.', 'Ayarlar › Yazıcılar (veya localhost:631 adresindeki CUPS sayfası) üzerinden ekle. Genelde kendiliğinden bulunur.', 'Bulunmazsa "hplip" paketini kur ve terminalde "hp-setup" çalıştır.'],
};

const pluginSteps: Localized<string[]> = {
  en: ['Install the "hplip" package from your distribution.', 'Run "hp-plugin" in a terminal and accept HP\'s licence to download the plug-in.', 'Run "hp-setup" (or add the printer under Settings › Printers).'],
  de: ['Installiere das Paket „hplip“ deiner Distribution.', 'Führe im Terminal „hp-plugin“ aus und akzeptiere HPs Lizenz, um das Plug-in herunterzuladen.', 'Führe „hp-setup“ aus (oder füge den Drucker unter Einstellungen › Drucker hinzu).'],
  fr: ['Installez le paquet « hplip » de votre distribution.', "Lancez « hp-plugin » dans un terminal et acceptez la licence HP pour télécharger le plug-in.", "Lancez « hp-setup » (ou ajoutez l'imprimante dans Paramètres › Imprimantes)."],
  es: ['Instala el paquete «hplip» de tu distribución.', 'Ejecuta «hp-plugin» en una terminal y acepta la licencia de HP para descargar el complemento.', 'Ejecuta «hp-setup» (o añade la impresora en Configuración › Impresoras).'],
  it: ['Installa il pacchetto "hplip" della tua distribuzione.', 'Esegui "hp-plugin" in un terminale e accetta la licenza HP per scaricare il plug-in.', 'Esegui "hp-setup" (oppure aggiungi la stampante in Impostazioni › Stampanti).'],
  ja: ['ディストリビューションの「hplip」パッケージをインストールします。', '端末で「hp-plugin」を実行し、HP のライセンスに同意してプラグインをダウンロードします。', '「hp-setup」を実行します（または 設定 › プリンター から追加します）。'],
  nl: ['Installeer het pakket "hplip" van je distributie.', 'Voer "hp-plugin" uit in een terminal en accepteer HP\'s licentie om de plug-in te downloaden.', 'Voer "hp-setup" uit (of voeg de printer toe via Instellingen › Printers).'],
  pt: ['Instale o pacote "hplip" da sua distribuição.', 'Execute "hp-plugin" num terminal e aceite a licença da HP para transferir o plug-in.', 'Execute "hp-setup" (ou adicione a impressora em Definições › Impressoras).'],
  tr: ['Dağıtımının "hplip" paketini kur.', 'Terminalde "hp-plugin" çalıştır ve eklentiyi indirmek için HP lisansını kabul et.', '"hp-setup" çalıştır (veya yazıcıyı Ayarlar › Yazıcılar üzerinden ekle).'],
};

/** Linux report from HP's own HPLIP device list. plugin: 0 none, 1 required, 2 optional. */
export function hplipLinux(plugin: 0 | 1 | 2, scans = false): Report {
  const source = { label: HPLIP_LABEL, url: HPLIP_URL };
  if (plugin === 1) {
    return {
      system: 'linux', status: 'workaround',
      summary: {
        en: `HP's Linux driver (HPLIP) supports ${scans ? 'printing and scanning' : 'it'}, but it needs HP's closed-source plug-in, which you install once with "hp-plugin".`,
        de: `HPs Linux-Treiber (HPLIP) unterstützt ${scans ? 'Drucken und Scannen' : 'ihn'}, braucht aber HPs proprietäres Plug-in, das du einmalig mit „hp-plugin“ installierst.`,
        fr: `Le pilote Linux de HP (HPLIP) prend en charge ${scans ? "l'impression et la numérisation" : 'ce modèle'}, mais il faut le plug-in propriétaire de HP, à installer une fois avec « hp-plugin ».`,
        es: `El controlador de Linux de HP (HPLIP) admite ${scans ? 'impresión y escaneo' : 'este modelo'}, pero necesita el complemento privativo de HP, que se instala una vez con «hp-plugin».`,
        it: `Il driver Linux di HP (HPLIP) supporta ${scans ? 'stampa e scansione' : 'questo modello'}, ma richiede il plug-in proprietario di HP, da installare una volta con "hp-plugin".`,
        ja: `HP の Linux ドライバー（HPLIP）で${scans ? '印刷とスキャン' : '使用'}できますが、HP のプロプライエタリなプラグインが必要です。「hp-plugin」で一度だけインストールします。`,
        nl: `HP's Linux-driver (HPLIP) ondersteunt ${scans ? 'printen en scannen' : 'dit model'}, maar heeft HP's gesloten plug-in nodig, die je eenmalig installeert met "hp-plugin".`,
        pt: `O driver Linux da HP (HPLIP) suporta ${scans ? 'impressão e digitalização' : 'este modelo'}, mas precisa do plug-in proprietário da HP, instalado uma vez com "hp-plugin".`,
        tr: `HP'nin Linux sürücüsü (HPLIP) ${scans ? 'yazdırma ve taramayı' : 'bu modeli'} destekliyor; ancak bir kez "hp-plugin" ile kurulan, HP'nin kapalı kaynak eklentisi gerekiyor.`,
      },
      steps: pluginSteps, source,
    };
  }
  return {
    system: 'linux', status: 'works',
    summary: {
      en: `Supported by HP's own Linux driver (HPLIP), which ships with most distributions${scans ? ', for both printing and scanning' : ''}. It usually works as soon as it is connected.`,
      de: `Wird von HPs eigenem Linux-Treiber (HPLIP) unterstützt, der in den meisten Distributionen enthalten ist${scans ? ' – Drucken und Scannen' : ''}. Meist funktioniert er sofort nach dem Anschließen.`,
      fr: `Pris en charge par le pilote Linux de HP (HPLIP), inclus dans la plupart des distributions${scans ? ', pour l\'impression et la numérisation' : ''}. En général, elle fonctionne dès le branchement.`,
      es: `Compatible con el controlador de Linux de HP (HPLIP), incluido en la mayoría de distribuciones${scans ? ', para imprimir y escanear' : ''}. Suele funcionar nada más conectarla.`,
      it: `Supportata dal driver Linux di HP (HPLIP), incluso nella maggior parte delle distribuzioni${scans ? ', sia per la stampa sia per la scansione' : ''}. Di solito funziona appena collegata.`,
      ja: `ほとんどのディストリビューションに含まれる HP 純正の Linux ドライバー（HPLIP）で対応しています${scans ? '（印刷・スキャンとも）' : ''}。通常は接続するだけで使えます。`,
      nl: `Ondersteund door HP's eigen Linux-driver (HPLIP), die bij de meeste distributies zit${scans ? ', voor printen én scannen' : ''}. Meestal werkt hij zodra hij is aangesloten.`,
      pt: `Suportada pelo driver Linux da própria HP (HPLIP), incluído na maioria das distribuições${scans ? ', para imprimir e digitalizar' : ''}. Normalmente funciona assim que é ligada.`,
      tr: `Çoğu dağıtımda hazır gelen, HP'nin kendi Linux sürücüsü (HPLIP) tarafından destekleniyor${scans ? '; hem yazdırma hem tarama' : ''}. Genelde bağlar bağlamaz çalışıyor.`,
    },
    steps: hplipSteps, source,
  };
}

/** Linux report from the brlaser driver's list of confirmed Brother lasers. */
export function brlaserLinux(): Report {
  return {
    system: 'linux', status: 'works',
    summary: {
      en: 'Reported to work with the open-source brlaser driver, packaged as "printer-driver-brlaser" in Debian, Ubuntu, openSUSE, Arch and others.',
      de: 'Funktioniert laut Bericht mit dem Open-Source-Treiber brlaser, als „printer-driver-brlaser“ in Debian, Ubuntu, openSUSE, Arch und anderen enthalten.',
      fr: 'Fonctionne selon les retours avec le pilote libre brlaser, empaqueté sous « printer-driver-brlaser » dans Debian, Ubuntu, openSUSE, Arch et d\'autres.',
      es: 'Funciona, según los informes, con el controlador libre brlaser, empaquetado como «printer-driver-brlaser» en Debian, Ubuntu, openSUSE, Arch y otras.',
      it: 'Segnalata come funzionante con il driver open source brlaser, disponibile come "printer-driver-brlaser" in Debian, Ubuntu, openSUSE, Arch e altre.',
      ja: 'オープンソースの brlaser ドライバーで動作すると報告されています。Debian、Ubuntu、openSUSE、Arch などで「printer-driver-brlaser」として提供されています。',
      nl: 'Werkt volgens meldingen met de opensource-driver brlaser, als "printer-driver-brlaser" beschikbaar in Debian, Ubuntu, openSUSE, Arch en andere.',
      pt: 'Funciona, segundo relatos, com o driver livre brlaser, disponível como "printer-driver-brlaser" no Debian, Ubuntu, openSUSE, Arch e outros.',
      tr: 'Açık kaynak brlaser sürücüsüyle çalıştığı bildirilmiş; Debian, Ubuntu, openSUSE, Arch ve diğerlerinde "printer-driver-brlaser" paketi olarak geliyor.',
    },
    steps: {
      en: ['Install the "printer-driver-brlaser" package (and Ghostscript, if it is not already installed).', 'Add the printer in Settings › Printers or CUPS and pick the model entry marked "brlaser".'],
      de: ['Installiere das Paket „printer-driver-brlaser“ (und Ghostscript, falls nicht vorhanden).', 'Füge den Drucker unter Einstellungen › Drucker oder in CUPS hinzu und wähle den Modelleintrag mit „brlaser“.'],
      fr: ['Installez le paquet « printer-driver-brlaser » (et Ghostscript s\'il manque).', "Ajoutez l'imprimante dans Paramètres › Imprimantes ou CUPS et choisissez l'entrée marquée « brlaser »."],
      es: ['Instala el paquete «printer-driver-brlaser» (y Ghostscript si no lo tienes).', 'Añade la impresora en Configuración › Impresoras o en CUPS y elige el modelo marcado con «brlaser».'],
      it: ['Installa il pacchetto "printer-driver-brlaser" (e Ghostscript, se manca).', 'Aggiungi la stampante in Impostazioni › Stampanti o in CUPS e scegli la voce del modello con "brlaser".'],
      ja: ['「printer-driver-brlaser」パッケージ（未導入なら Ghostscript も）をインストールします。', '設定 › プリンターまたは CUPS でプリンターを追加し、「brlaser」と書かれた機種を選びます。'],
      nl: ['Installeer het pakket "printer-driver-brlaser" (en Ghostscript als dat ontbreekt).', 'Voeg de printer toe via Instellingen › Printers of CUPS en kies het model met "brlaser".'],
      pt: ['Instale o pacote "printer-driver-brlaser" (e o Ghostscript, se faltar).', 'Adicione a impressora em Definições › Impressoras ou no CUPS e escolha o modelo marcado com "brlaser".'],
      tr: ['"printer-driver-brlaser" paketini kur (yoksa Ghostscript\'i de).', 'Yazıcıyı Ayarlar › Yazıcılar veya CUPS üzerinden ekle ve "brlaser" yazan model girişini seç.'],
    },
    source: { label: 'brlaser (Brother laser driver): supported printers', url: 'https://github.com/pdewacht/brlaser' },
  };
}
