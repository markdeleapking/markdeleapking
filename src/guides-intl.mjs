// Translated editions of selected guides. Facts come from the English guide in src/guides/; keep them in step.
import { SITE } from './site.mjs';
import { esc } from './util.mjs';
import { diagram } from './diagram.mjs';
import { breadcrumbLd } from './layout.mjs';
import { GUIDES } from './guides.mjs';

export const INTL_SLUG = 'zero-downtime-deploys-few-vms';
const BASE = `/guides/${INTL_SLUG}/`;

const T = [
  { lang: 'es', name: 'Español', short: 'Despliegues sin caídas en pocos servidores',
    h1: 'Cómo desplegar sin caídas en un puñado de máquinas virtuales',
    d: 'Carpetas por versión, cambio atómico de enlace, comprobaciones con vuelta atrás automática y despliegues que nombran el commit exacto que publican.',
    sum: 'En CloudVerg, más de una docena de productos en producción comparten unos pocos servidores Linux y todos se despliegan igual. Cada versión va en su propia carpeta, un enlace cambia a ella en un paso y las comprobaciones deciden si se queda.',
    ui: ['Inicio', 'Guías', 'Recorrido de un despliegue', 'Seguir leyendo', 'Versión completa en inglés', 'Cuéntame qué ejecutas y dónde se atasca', 'Otros idiomas'],
    dg: ['Commit publicado', 'Compilar en otra máquina', 'Carpeta nueva y cambio de enlace', 'Comprobaciones', 'Se queda o vuelve atrás'],
    secs: [
      ['Una carpeta por versión', 'Cada sitio tiene una carpeta de versiones y un enlace llamado "current" al que apunta el servidor web. El despliegue sube la compilación a una carpeta nueva y mueve el enlace. En Linux ese movimiento es atómico: cada visitante recibe la versión anterior o la nueva, nunca una mezcla. Las últimas versiones quedan en disco y un comando vuelve atrás.'],
      ['Publica el commit que probaste', 'Primero se sube el código y después se despliega desde una copia limpia de ese commit. Antes de cambiar el enlace se confirma que la versión en vivo es antecesora de la que llega, para no pisar el trabajo de otra persona. El despliegue falla con un mensaje claro si no puede publicar exactamente el commit pedido.'],
      ['Compila lejos de tus clientes', 'En pocos servidores, el mayor riesgo suele ser tu propio despliegue. Las compilaciones corren en otras máquinas y por la red viaja únicamente lo que cambió. Cada bloqueo protege un único recurso, así que los sitios que no comparten nada se despliegan a la vez.'],
      ['Di qué hizo un despliegue fallido', 'Un fallo antes del cambio de enlace y uno después piden respuestas distintas, por eso el código de salida los distingue. Si la versión anterior sigue sirviendo, no se lanza ninguna vuelta atrás. Y cuando se lanza, vuelve a la versión registrada justo antes del cambio.'],
      ['Compruébalo como un visitante', 'Un panel en verde es una afirmación. Después de cada publicación reviso el estado y la versión del sitio, confirmo que el commit en vivo coincide y pido las páginas que tocó el cambio.'],
    ] },
  { lang: 'fr', name: 'Français', short: 'Déployer sans coupure sur quelques serveurs',
    h1: 'Comment déployer sans coupure sur une poignée de machines virtuelles',
    d: 'Un dossier par version, une bascule atomique du lien, des contrôles avec retour arrière automatique et des déploiements qui nomment leur commit exact.',
    sum: 'Chez CloudVerg, plus d’une douzaine de produits en production partagent quelques serveurs Linux et se déploient tous de la même façon. Chaque version a son dossier, un lien bascule dessus en une étape et des contrôles décident si elle reste.',
    ui: ['Accueil', 'Guides', 'Le trajet d’un déploiement', 'À lire ensuite', 'Version complète en anglais', 'Dites-moi ce que vous exploitez et où ça bloque', 'Autres langues'],
    dg: ['Commit poussé', 'Construire ailleurs', 'Nouveau dossier, bascule du lien', 'Contrôles de santé', 'On garde ou on revient'],
    secs: [
      ['Un dossier par version', 'Chaque site a un dossier de versions et un lien nommé "current" que le serveur web suit. Le déploiement envoie la nouvelle construction dans un dossier neuf puis déplace le lien. Sous Linux ce geste est atomique : le visiteur reçoit l’ancienne version ou la nouvelle, jamais un mélange. Les dernières versions restent sur le disque et une commande revient en arrière.'],
      ['Livrez le commit testé', 'On pousse d’abord, puis on déploie depuis une copie propre de ce commit. Avant la bascule, le déploiement vérifie que la version en ligne est un ancêtre de celle qui arrive, pour ne pas écraser le travail de quelqu’un. S’il ne peut pas livrer exactement le commit demandé, il échoue avec un message clair.'],
      ['Construisez loin des clients', 'Sur peu de serveurs, le plus grand risque est souvent votre propre déploiement. Les constructions tournent sur d’autres machines et seuls les fichiers modifiés traversent le réseau. Chaque verrou protège une seule ressource, donc les sites indépendants se déploient en même temps.'],
      ['Dites ce qu’a fait un échec', 'Un échec avant la bascule et un échec après n’appellent pas la même réponse, et le code de sortie les distingue. Si l’ancienne version sert toujours, aucun retour arrière n’est lancé. Quand il l’est, il revient à la version notée juste avant la bascule.'],
      ['Vérifiez comme un visiteur', 'Un tableau au vert reste une affirmation. Après chaque livraison, je contrôle la santé et la version du site, je confirme que le commit en ligne est le bon et je demande les pages touchées.'],
    ] },
  { lang: 'de', name: 'Deutsch', short: 'Deployments ohne Ausfall auf wenigen VMs',
    h1: 'Deployments ohne Ausfall auf einer Handvoll virtueller Maschinen',
    d: 'Ein Ordner je Release, atomarer Linkwechsel, Gesundheitsprüfungen mit automatischem Zurückrollen und Deployments, die ihren genauen Commit nennen.',
    sum: 'Bei CloudVerg teilen sich mehr als ein Dutzend laufende Produkte wenige Linux-Server, und alle werden gleich ausgeliefert. Jedes Release bekommt einen eigenen Ordner, ein Link wechselt in einem Schritt darauf und Prüfungen entscheiden, ob es bleibt.',
    ui: ['Start', 'Anleitungen', 'Der Weg eines Deployments', 'Weiterlesen', 'Vollständige Fassung auf Englisch', 'Schreiben Sie mir, was Sie betreiben und wo es hakt', 'Andere Sprachen'],
    dg: ['Gepushter Commit', 'Anderswo bauen', 'Neuer Ordner, Link wechseln', 'Prüfungen', 'Bleibt oder rollt zurück'],
    key: ['Das Wichtigste in Kürze', [
      'Liefern Sie aus einer sauberen Kopie des gepushten Commits aus, nie aus einem Arbeitsordner.',
      'Legen Sie jedes Release in einen eigenen Ordner und wechseln Sie einen Link namens "current" in einem atomaren Schritt. Behalten Sie die letzten Releases.',
      'Führen Sie nach dem Wechsel eine Gesundheitsprüfung und einen Smoke-Test aus. Schlägt einer fehl, rollt das Deployment von selbst zurück.',
      'Bauen Sie nicht auf den Servern, die Kunden bedienen, und lassen Sie auf einer Maschine immer nur einen schweren Schritt gleichzeitig laufen.',
      'Jedes Deployment nennt seinen Commit und meldet für keinen anderen Erfolg.',
    ]],
    secs: [
      ['Ein Ordner je Release', 'Jede Website hat einen Release-Ordner und einen Link namens "current", auf den der Webserver zeigt. Das Deployment lädt den neuen Build in einen frischen Ordner und verschiebt dann den Link. Unter Linux ist das atomar: Besucher bekommen die alte oder die neue Version, nie eine Mischung. Die letzten Releases bleiben auf der Platte, ein Befehl geht zurück.'],
      ['Liefern Sie den getesteten Commit', 'Erst pushen, dann aus einer sauberen Kopie dieses Commits ausliefern. Vor dem Wechsel wird geprüft, ob die laufende Version ein Vorgänger der neuen ist, damit fremde Arbeit nicht überschrieben wird. Kann das Deployment nicht genau den verlangten Commit ausliefern, bricht es mit klarer Meldung ab.'],
      ['Bauen Sie fern der Kundenserver', 'Auf wenigen Servern ist das eigene Deployment oft das größte Risiko. Builds laufen auf getrennten Maschinen, und über das Netz gehen ausschließlich die geänderten Dateien. Jede Sperre schützt genau eine Ressource, deshalb laufen unabhängige Websites nebeneinander.'],
      ['Sagen Sie, was ein Fehlschlag getan hat', 'Ein Fehler vor dem Wechsel braucht eine andere Antwort als einer danach, und der Exit-Code unterscheidet beides. Bedient noch die alte Version, startet kein Zurückrollen. Wenn doch, dann auf das Release, das unmittelbar vor dem Wechsel notiert wurde.'],
      ['Prüfen Sie wie ein Besucher', 'Eine grüne Anzeige ist eine Behauptung. Nach jeder Auslieferung prüfe ich Zustand und Version der Website, vergleiche den laufenden Commit und rufe die geänderten Seiten auf.'],
    ] },
  { lang: 'pt', name: 'Português', short: 'Deploy sem queda em poucos servidores',
    h1: 'Como fazer deploy sem tirar o site do ar em poucas máquinas virtuais',
    d: 'Uma pasta por versão, troca atômica de link, verificações com retorno automático e deploys que informam o commit exato que estão publicando no ar.',
    sum: 'Na CloudVerg, mais de uma dúzia de produtos no ar dividem poucos servidores Linux e todos são publicados do mesmo jeito. Cada versão ganha sua pasta, um link muda para ela em um passo e as verificações decidem se ela fica.',
    ui: ['Início', 'Guias', 'O caminho de um deploy', 'Leia também', 'Versão completa em inglês', 'Conte o que você roda e onde trava', 'Outros idiomas'],
    dg: ['Commit enviado', 'Compilar em outra máquina', 'Pasta nova e troca do link', 'Verificações', 'Fica ou volta'],
    secs: [
      ['Uma pasta por versão', 'Cada site tem uma pasta de versões e um link chamado "current" para o qual o servidor web aponta. O deploy envia a nova compilação para uma pasta nova e então move o link. No Linux essa troca é atômica: o visitante recebe a versão antiga ou a nova, nunca uma mistura. As últimas versões ficam no disco e um comando volta atrás.'],
      ['Publique o commit que você testou', 'Primeiro envie o código, depois faça o deploy a partir de uma cópia limpa desse commit. Antes da troca, o deploy confirma que a versão no ar é ancestral da que está chegando, para não apagar o trabalho de outra pessoa. Se não puder publicar exatamente o commit pedido, ele falha com uma mensagem clara.'],
      ['Compile longe dos clientes', 'Em poucos servidores, o maior risco costuma ser o próprio deploy. As compilações rodam em outras máquinas e pela rede passam apenas os arquivos alterados. Cada trava protege um único recurso, então sites sem nada em comum são publicados ao mesmo tempo.'],
      ['Diga o que um deploy com falha fez', 'Falhar antes da troca e falhar depois pedem respostas diferentes, e o código de saída separa os dois casos. Se a versão anterior continua no ar, nenhum retorno é iniciado. Quando é, volta para a versão registrada logo antes da troca.'],
      ['Confira como um visitante', 'Um painel verde é uma afirmação. Depois de cada publicação eu verifico a saúde e a versão do site, confirmo o commit no ar e abro as páginas que a mudança tocou.'],
    ] },
  { lang: 'ja', name: '日本語', short: '少数のVMで無停止デプロイする方法',
    h1: '少数の仮想マシンで無停止デプロイを行う方法',
    d: 'リリースごとのフォルダ、リンクの原子的な切り替え、ヘルスチェックと自動ロールバック、本番とは別のマシンでのビルド、そして公開するコミットを必ず明示するデプロイ。少数のサーバーで多くのサイトを止めずに更新するための実際の手順を、順を追って具体的にわかりやすく解説します。',
    sum: 'CloudVergでは十数を超える稼働中の製品が数台のLinuxサーバーを共有し、すべて同じ方法でデプロイします。リリースごとに専用のフォルダを作り、リンクを一度で切り替え、残すかどうかはヘルスチェックが決めます。',
    ui: ['ホーム', 'ガイド', 'デプロイの流れ', '関連記事', '英語の完全版', '運用中の構成と詰まっている点を教えてください', '他の言語'],
    dg: ['プッシュ済みのコミット', '別のマシンでビルド', '新フォルダへ切り替え', 'ヘルスチェック', '維持するか戻す'],
    secs: [
      ['リリースごとのフォルダ', '各サイトにはリリース用のフォルダと、ウェブサーバーが参照する "current" というリンクがあります。デプロイは新しいビルドを新しいフォルダに置いてからリンクを移します。Linuxではこの操作が原子的なので、訪問者には旧版か新版のどちらかが届き、混ざることはありません。直近のリリースはディスクに残り、コマンド一つで戻せます。'],
      ['テストしたコミットを公開する', '先にプッシュし、そのコミットのきれいなコピーからデプロイします。切り替え前に、稼働中の版が新しい版の祖先であることを確認し、他の人の作業を上書きしないようにします。指定されたコミットそのものを公開できない場合は、理由を示して失敗します。'],
      ['ビルドは本番から離す', 'サーバーが少ないと、最大のリスクは自分のデプロイになりがちです。ビルドは別のマシンで行い、ネットワークを通るのは変更されたファイルだけです。ロックは一つの資源だけを守るので、無関係なサイトは同時にデプロイできます。'],
      ['失敗が何をしたかを伝える', '切り替え前の失敗と切り替え後の失敗では対応が違うため、終了コードで区別します。旧版がそのまま動いていればロールバックは始めません。始める場合は、切り替え直前に記録した版へ戻します。'],
      ['訪問者と同じ方法で確かめる', '緑の表示はまだ主張にすぎません。公開のたびにサイトの状態とバージョンを確認し、稼働中のコミットを照合して、変更したページを実際に開きます。'],
    ] },
  { lang: 'zh', name: '中文', short: '少量虚拟机上的零停机部署',
    h1: '如何在少量虚拟机上做到零停机部署',
    d: '每个版本单独一个目录，用原子操作切换链接，上线后自动做健康检查，检查失败就自动回滚；构建放在不对外服务的机器上完成，每次部署都明确指出要发布的是哪一个提交。本文按实际顺序说明，如何在很少的几台服务器上持续更新许多网站而不中断访问，出了问题又能很快退回上一版。',
    sum: '在 CloudVerg，十几个以上的线上产品共用几台 Linux 服务器，部署方式完全相同。每个版本放进自己的目录，链接一步切换过去，由健康检查决定它能否留下。',
    ui: ['首页', '指南', '一次部署的流程', '延伸阅读', '英文完整版', '告诉我你在运行什么、卡在哪里', '其他语言'],
    dg: ['已推送的提交', '在别的机器上构建', '新目录并切换链接', '健康检查', '保留或回滚'],
    secs: [
      ['一个版本一个目录', '每个网站有一个版本目录，以及一个名为 "current" 的链接，网页服务器指向它。部署时把新的构建传到全新目录，再移动链接。在 Linux 上这一步是原子的，访问者拿到的要么是旧版，要么是新版，不会混杂。最近几个版本保留在磁盘上，一条命令即可退回。'],
      ['发布你测试过的提交', '先推送，再从该提交的干净副本部署。切换之前确认线上版本是即将发布版本的祖先，避免覆盖别人的工作。如果无法发布所要求的那个提交，部署会带着清楚的信息失败。'],
      ['构建要远离服务客户的机器', '服务器很少时，最大的风险往往是自己的部署。构建在另外的机器上进行，只有变化的文件通过网络传输。每把锁只保护一个资源，互不相关的网站可以同时部署。'],
      ['说清楚失败的部署做了什么', '切换前失败和切换后失败需要不同处理，因此用退出码加以区分。如果旧版本仍在服务，就不启动回滚。确实回滚时，只回到切换前刚记录的那个版本。'],
      ['像访问者一样检查', '面板显示绿色只是一种说法。每次发布后，我检查网站的健康状态和版本号，核对线上提交，并实际打开改动涉及的页面。'],
    ] },
  { lang: 'hi', name: 'हिन्दी', short: 'कुछ VM पर बिना रुकावट डिप्लॉय',
    h1: 'गिने-चुने वर्चुअल मशीनों पर बिना डाउनटाइम डिप्लॉय कैसे करें',
    d: 'हर रिलीज़ का अलग फ़ोल्डर, एक झटके में लिंक बदलना, हेल्थ चेक के साथ अपने आप वापसी, और हर डिप्लॉय में साफ़ लिखा कमिट। पूरा तरीका आसान भाषा में।',
    sum: 'CloudVerg पर एक दर्जन से ज़्यादा चालू उत्पाद कुछ ही Linux सर्वर साझा करते हैं और सब एक ही तरीके से डिप्लॉय होते हैं। हर रिलीज़ का अपना फ़ोल्डर होता है, लिंक एक कदम में उस पर जाता है और हेल्थ चेक तय करते हैं कि वह रहेगी या नहीं।',
    ui: ['मुखपृष्ठ', 'गाइड', 'एक डिप्लॉय का रास्ता', 'आगे पढ़ें', 'पूरा लेख अंग्रेज़ी में', 'बताइए आप क्या चलाते हैं और कहाँ अटकते हैं', 'अन्य भाषाएँ'],
    dg: ['पुश किया हुआ कमिट', 'अलग मशीन पर बिल्ड', 'नया फ़ोल्डर, लिंक बदलें', 'हेल्थ चेक', 'रखें या लौटें'],
    secs: [
      ['हर रिलीज़ का अपना फ़ोल्डर', 'हर साइट में रिलीज़ का फ़ोल्डर और "current" नाम का एक लिंक होता है जिसे वेब सर्वर पढ़ता है। डिप्लॉय नया बिल्ड नए फ़ोल्डर में रखता है, फिर लिंक बदलता है। Linux पर यह बदलाव एक ही बार में होता है, इसलिए आगंतुक को पुराना या नया संस्करण मिलता है, मिला-जुला कभी नहीं। पिछली कुछ रिलीज़ डिस्क पर रहती हैं और एक कमांड से वापसी होती है।'],
      ['जो जाँचा वही भेजें', 'पहले कोड पुश करें, फिर उसी कमिट की साफ़ कॉपी से डिप्लॉय करें। लिंक बदलने से पहले पक्का किया जाता है कि चालू संस्करण आने वाले संस्करण का पूर्वज है, ताकि किसी और का काम न मिटे। माँगा गया कमिट न भेज पाने पर डिप्लॉय साफ़ संदेश के साथ रुक जाता है।'],
      ['बिल्ड ग्राहकों वाली मशीन से दूर रखें', 'कम सर्वरों पर सबसे बड़ा ख़तरा अक्सर अपना ही डिप्लॉय होता है। बिल्ड दूसरी मशीनों पर चलते हैं और नेटवर्क पर केवल बदली हुई फ़ाइलें जाती हैं। हर लॉक एक ही संसाधन बचाता है, इसलिए अलग साइटें साथ-साथ डिप्लॉय होती हैं।'],
      ['बताएँ कि असफल डिप्लॉय ने क्या किया', 'लिंक बदलने से पहले और बाद की विफलता के जवाब अलग होते हैं, इसलिए एग्ज़िट कोड दोनों को अलग बताता है। पुराना संस्करण चल रहा हो तो कोई रोलबैक शुरू नहीं होता। होता है तो ठीक पहले दर्ज किए गए संस्करण पर लौटता है।'],
      ['आगंतुक की तरह जाँचें', 'हरा डैशबोर्ड केवल एक दावा है। हर रिलीज़ के बाद मैं साइट की सेहत और संस्करण देखता हूँ, चालू कमिट मिलाता हूँ और बदले हुए पन्ने खोलता हूँ।'],
    ] },
  { lang: 'ar', dir: 'rtl', name: 'العربية', short: 'نشر بلا توقف على عدد قليل من الخوادم',
    h1: 'كيف تنشر دون أي توقف على عدد قليل من الأجهزة الافتراضية',
    d: 'مجلد لكل إصدار، وتبديل ذري للرابط، وفحوص للسلامة مع رجوع تلقائي، وبناء بعيدا عن خوادم العملاء، وعمليات نشر تذكر الالتزام الذي تنشره بالتحديد.',
    sum: 'في CloudVerg يتشارك أكثر من اثني عشر منتجا عاملا بضعة خوادم Linux، وتُنشر جميعها بالطريقة نفسها. لكل إصدار مجلده، وينتقل إليه رابط في خطوة واحدة، ثم تقرر فحوص السلامة إن كان سيبقى.',
    ui: ['الرئيسية', 'الأدلة', 'مسار عملية النشر', 'اقرأ أيضا', 'النسخة الكاملة بالإنجليزية', 'أخبرني بما تشغّله وأين تتعثر', 'لغات أخرى'],
    dg: ['التزام مدفوع', 'البناء على جهاز آخر', 'مجلد جديد ثم تبديل الرابط', 'فحوص السلامة', 'يبقى أو يعود'],
    secs: [
      ['مجلد لكل إصدار', 'لكل موقع مجلد للإصدارات ورابط اسمه "current" يشير إليه خادم الويب. تضع عملية النشر البناء الجديد في مجلد جديد ثم تنقل الرابط. هذا النقل في Linux ذري، فيحصل الزائر على الإصدار القديم أو الجديد ولا يحصل على خليط أبدا. تبقى الإصدارات الأخيرة على القرص ويعيدك أمر واحد إليها.'],
      ['انشر الالتزام الذي اختبرته', 'ادفع الشيفرة أولا ثم انشر من نسخة نظيفة من ذلك الالتزام. قبل التبديل تتأكد العملية من أن الإصدار العامل سلف للإصدار القادم حتى لا تمحو عمل شخص آخر. وإن تعذر نشر الالتزام المطلوب بعينه فشلت برسالة واضحة.'],
      ['ابنِ بعيدا عن خوادم العملاء', 'حين تكون الخوادم قليلة يكون أكبر خطر غالبا هو نشرك أنت. يجري البناء على أجهزة منفصلة ولا تعبر الشبكة إلا الملفات التي تغيرت. ويحمي كل قفل موردا واحدا، فتُنشر المواقع المستقلة في الوقت نفسه.'],
      ['قل بوضوح ماذا فعل النشر الفاشل', 'الفشل قبل التبديل يحتاج استجابة غير الفشل بعده، ورمز الخروج يفرق بينهما. إذا ظل الإصدار السابق يخدم الزوار فلا يبدأ أي رجوع. وإن بدأ عاد إلى الإصدار المسجل قبل التبديل مباشرة.'],
      ['تحقق كما يفعل الزائر', 'اللوحة الخضراء مجرد ادعاء. بعد كل نشر أفحص سلامة الموقع ورقم إصداره، وأطابق الالتزام العامل، وأفتح الصفحات التي مسها التغيير.'],
    ] },
];

const pathFor = (lang) => (lang === 'en' ? BASE : `${BASE}${lang}/`);

export const intlHreflang = () => [['en', 'en'], ...T.map((t) => [t.lang, t.lang]), ['x-default', 'en']]
  .map(([code, lang]) => `<link rel="alternate" hreflang="${code}" href="${SITE.url}${pathFor(lang)}">`).join('\n');

export const intlLinks = (current = 'en') => [{ lang: 'en', name: 'English' }, ...T].filter((t) => t.lang !== current)
  .map((t) => `<a href="${pathFor(t.lang)}" hreflang="${t.lang}" lang="${t.lang}">${t.name}</a>`).join(' · ');

export const intlGuideList = () => T.map((t) => ({ path: pathFor(t.lang), title: t.h1 }));

export function intlGuidePages() {
  // A translation carries the English guide's dates.
  const en = GUIDES.find((g) => g.slug === INTL_SLUG);
  const dates = en ? { datePublished: en.published, dateModified: en.modified || en.published } : {};
  return T.map((t) => {
    const path = pathFor(t.lang), url = `${SITE.url}${path}`;
    const [home, guides, flow, related, english, ask, others] = t.ui;
    const fig = diagram({ id: `dg-${t.lang}`, title: flow, desc: t.dg.join('. '), layers: t.dg.map((box, i) => ({ boxes: [box], ...(i < t.dg.length - 1 ? { via: '' } : {}) })) });
    const body = `<article class="wrap essay">
<header class="page-head hero-band"><p class="eyebrow">CloudVerg</p><h1>${esc(t.h1)}</h1><span class="rule" aria-hidden="true"></span><p class="lede">${esc(t.sum)}</p></header>
${fig}
${t.key ? `<aside class="inshort" aria-labelledby="key-h"><h2 id="key-h">${esc(t.key[0])}</h2><ul>${t.key[1].map((x) => `<li>${esc(x)}</li>`).join('')}</ul></aside>\n` : ''}<div class="prose">${t.secs.map(([h, p], i) => `<section aria-labelledby="s${i}-h"><h2 id="s${i}-h">${esc(h)}</h2><p>${esc(p)}</p></section>`).join('\n')}</div>
<section class="related" aria-labelledby="rel-h"><h2 id="rel-h">${esc(related)}</h2><ul class="plain">
<li><a href="${BASE}" hreflang="en">${esc(english)}</a></li>
<li><a href="/guides/evidence-gate-before-deploy/" hreflang="en" lang="en">How an evidence gate decides what may ship</a></li>
<li><a href="/writing/small-releases/" hreflang="en" lang="en">Small releases and one-command rollback</a></li>
<li><a href="/work/running-the-fleet/" hreflang="en" lang="en">Case study: keeping a dozen live products steady</a></li>
<li><a href="/contact/?topic=advisory&amp;from=${BASE}">${esc(ask)}</a></li>
</ul></section>
<nav aria-label="${esc(others)}"><h2>${esc(others)}</h2><p>${intlLinks(t.lang)}</p></nav>
</article>`;
    return {
      path, lang: t.lang, dir: t.dir, title: `${t.short} | Mark King`, description: t.d, current: '/writing/', type: 'article', og: 'og/generic.png', headExtra: intlHreflang(), body,
      ld: [{
        '@context': 'https://schema.org', '@type': 'TechArticle', '@id': `${url}#article`, headline: t.h1, description: t.d, url, mainEntityOfPage: url, inLanguage: t.lang, ...dates,
        translationOfWork: { '@id': `${SITE.url}${BASE}#article` }, isPartOf: { '@id': `${SITE.url}/#website` },
        author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: `${SITE.url}/about/` },
        publisher: { '@type': 'Person', name: SITE.name, '@id': `${SITE.url}/#person` },
      }, breadcrumbLd([[home, '/'], [guides, '/guides/'], [t.short, path]])],
    };
  });
}
