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
