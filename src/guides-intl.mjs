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
  { lang: 'ko', name: '한국어', short: '소수의 VM에서 무중단 배포하기',
    h1: '몇 대의 가상 머신에서 무중단으로 배포하는 방법',
    d: '릴리스마다 폴더 하나, 링크의 원자적 전환, 자동 롤백이 따르는 점검, 그리고 어떤 커밋을 배포했는지 정확히 밝히는 배포 방식으로, 적은 수의 서버에서 여러 사이트를 안정적으로 운영하는 실제 절차를 순서대로 설명합니다.',
    sum: 'CloudVerg에서는 수십 개가 넘는 운영 제품이 몇 대의 Linux 서버를 함께 쓰며 모두 같은 방식으로 배포됩니다. 릴리스마다 자기 폴더가 있고, 링크가 한 단계로 그쪽을 가리키며, 점검이 남길지 되돌릴지 결정합니다.',
    ui: ['홈', '가이드', '배포 흐름', '이어 읽기', '영어 전체본', '운영 중인 구성과 막히는 지점을 알려 주세요', '다른 언어'],
    dg: ['푸시한 커밋', '다른 머신에서 빌드', '새 폴더와 링크 전환', '상태 점검', '유지 또는 롤백'],
    secs: [
      ['릴리스마다 폴더 하나', '각 사이트에는 릴리스 폴더와 웹 서버가 따라가는 "current"라는 링크가 있습니다. 배포는 새 빌드를 새 폴더에 올린 뒤 링크를 옮깁니다. Linux에서는 이 이동이 원자적이어서 방문자는 이전 버전이나 새 버전 중 하나를 받고, 섞여 받지 않습니다. 최근 몇 개의 릴리스는 디스크에 남고 명령 하나로 되돌릴 수 있습니다.'],
      ['테스트한 커밋을 배포합니다', '먼저 코드를 푸시한 뒤 그 커밋의 깨끗한 사본에서 배포합니다. 링크를 바꾸기 전에 운영 중인 버전이 새로 들어오는 버전의 조상인지 확인해 다른 사람의 작업을 덮어쓰지 않습니다. 요청한 커밋을 정확히 배포할 수 없으면 분명한 메시지와 함께 실패합니다.'],
      ['고객 서버에서 멀리 빌드합니다', '서버가 적을 때 가장 큰 위험은 대개 자기 배포입니다. 빌드는 다른 머신에서 돌고, 네트워크로는 바뀐 파일만 오갑니다. 잠금은 자원 하나만 지키므로 서로 공유하는 것이 없는 사이트는 동시에 배포됩니다.'],
      ['실패한 배포가 한 일을 밝힙니다', '링크를 바꾸기 전의 실패와 그 뒤의 실패는 대응이 달라서 종료 코드로 둘을 구분합니다. 이전 버전이 계속 서비스 중이면 롤백을 시작하지 않습니다. 롤백이 시작되면 전환 직전에 기록한 릴리스로 돌아갑니다.'],
      ['방문자처럼 확인합니다', '대시보드가 초록색이라는 건 주장일 뿐입니다. 배포할 때마다 사이트 상태와 버전을 확인하고, 운영 중인 커밋이 맞는지 대조하고, 변경이 닿은 페이지를 실제로 요청합니다.'],
    ] },
  { lang: 'it', name: 'Italiano', short: 'Deploy senza interruzioni su pochi server',
    h1: 'Come distribuire senza interruzioni su una manciata di macchine virtuali',
    d: 'Una cartella per release, cambio atomico del link, controlli con rollback automatico e deploy che dichiarano il commit esatto che pubblicano.',
    sum: 'In CloudVerg più di una dozzina di prodotti in produzione condividono pochi server Linux e si distribuiscono tutti allo stesso modo. Ogni release ha la sua cartella, un link passa a quella in un unico passo e i controlli decidono se resta.',
    ui: ['Home', 'Guide', 'Il percorso di un deploy', 'Continua a leggere', 'Versione completa in inglese', 'Raccontami cosa esegui e dove si blocca', 'Altre lingue'],
    dg: ['Commit pushato', 'Build su un’altra macchina', 'Nuova cartella e cambio del link', 'Controlli', 'Resta o torna indietro'],
    secs: [
      ['Una cartella per release', 'Ogni sito ha una cartella delle release e un link chiamato "current" che il web server segue. Il deploy carica la nuova build in una cartella nuova e poi sposta il link. Su Linux questo spostamento è atomico: ogni visitatore riceve la versione precedente o quella nuova, mai un misto. Le ultime release restano sul disco e un comando torna indietro.'],
      ['Pubblica il commit che hai testato', 'Prima si pusha il codice, poi si distribuisce da una copia pulita di quel commit. Prima di cambiare il link si verifica che la versione in produzione sia antenata di quella in arrivo, per non cancellare il lavoro di qualcun altro. Se non può pubblicare esattamente il commit richiesto, il deploy fallisce con un messaggio chiaro.'],
      ['Compila lontano dai clienti', 'Con pochi server il rischio più grande è spesso il proprio deploy. Le build girano su altre macchine e sulla rete viaggia soltanto ciò che è cambiato. Ogni blocco protegge una sola risorsa, così i siti che non condividono nulla si distribuiscono nello stesso momento.'],
      ['Di’ cosa ha fatto un deploy fallito', 'Un errore prima del cambio del link e uno dopo richiedono risposte diverse, e il codice di uscita li distingue. Se la versione precedente sta ancora servendo, non parte nessun rollback. Quando parte, torna alla release registrata subito prima del cambio.'],
      ['Controlla come un visitatore', 'Una dashboard verde è un’affermazione. Dopo ogni pubblicazione controllo stato e versione del sito, confermo che il commit in produzione corrisponda e chiedo le pagine toccate dalla modifica.'],
    ] },
  { lang: 'id', name: 'Bahasa Indonesia', short: 'Deploy tanpa downtime di beberapa VM',
    h1: 'Cara deploy tanpa downtime di segelintir mesin virtual',
    d: 'Folder per rilis, penukaran tautan atomik, pemeriksaan dengan rollback otomatis, dan deploy yang menyebut commit persis yang diterbitkan.',
    sum: 'Di CloudVerg, lebih dari selusin produk di produksi berbagi beberapa server Linux dan semuanya deploy dengan cara yang sama. Setiap rilis masuk ke foldernya sendiri, tautan pindah ke sana dalam satu langkah, dan pemeriksaan yang memutuskan apakah rilis itu bertahan.',
    ui: ['Beranda', 'Panduan', 'Alur sebuah deploy', 'Baca lanjut', 'Versi lengkap dalam bahasa Inggris', 'Ceritakan apa yang Anda jalankan dan di mana macetnya', 'Bahasa lain'],
    dg: ['Commit yang di-push', 'Build di mesin lain', 'Folder baru dan penukaran tautan', 'Pemeriksaan', 'Bertahan atau kembali'],
    secs: [
      ['Satu folder per rilis', 'Setiap situs punya folder rilis dan tautan bernama "current" yang diikuti server web. Deploy mengunggah build baru ke folder baru lalu memindahkan tautan. Di Linux pemindahan itu atomik: setiap pengunjung mendapat versi lama atau versi baru, tidak pernah campuran. Beberapa rilis terakhir tetap di disk dan satu perintah bisa kembali.'],
      ['Terbitkan commit yang Anda uji', 'Push kode dulu, lalu deploy dari salinan bersih commit itu. Sebelum tautan ditukar, deploy memastikan versi yang aktif adalah leluhur dari versi yang datang, supaya pekerjaan orang lain tidak tertimpa. Kalau tidak bisa menerbitkan commit yang diminta persis, deploy gagal dengan pesan yang jelas.'],
      ['Build jauh dari mesin pelanggan', 'Dengan sedikit server, risiko terbesar sering kali deploy Anda sendiri. Build berjalan di mesin lain dan yang lewat jaringan hanya file yang berubah. Setiap kunci melindungi satu sumber daya, jadi situs yang tidak berbagi apa pun bisa deploy bersamaan.'],
      ['Katakan apa yang dilakukan deploy gagal', 'Gagal sebelum tautan ditukar dan gagal sesudahnya butuh tanggapan berbeda, karena itu kode keluar membedakan keduanya. Kalau versi sebelumnya masih melayani, rollback tidak dimulai. Kalau dimulai, ia kembali ke rilis yang dicatat tepat sebelum penukaran.'],
      ['Periksa seperti pengunjung', 'Dasbor hijau hanyalah klaim. Setelah setiap rilis saya memeriksa kesehatan dan versi situs, memastikan commit yang aktif cocok, dan meminta halaman yang tersentuh perubahan.'],
    ] },
  { lang: 'tr', name: 'Türkçe', short: 'Az sayıda VM’de kesintisiz dağıtım',
    h1: 'Bir avuç sanal makinede kesintisiz nasıl dağıtım yapılır',
    d: 'Sürüm başına bir klasör, atomik bağlantı değişimi, otomatik geri almalı kontroller ve tam olarak hangi commit’i yayınladığını söyleyen dağıtımlar.',
    sum: 'CloudVerg’de bir düzineden fazla canlı ürün birkaç Linux sunucusunu paylaşır ve hepsi aynı biçimde dağıtılır. Her sürüm kendi klasörüne gider, bir bağlantı tek adımda oraya döner ve kontroller kalıp kalmayacağına karar verir.',
    ui: ['Ana sayfa', 'Rehberler', 'Bir dağıtımın izlediği yol', 'Okumaya devam edin', 'İngilizce tam sürüm', 'Ne çalıştırdığınızı ve nerede takıldığınızı anlatın', 'Diğer diller'],
    dg: ['Gönderilen commit', 'Başka makinede derleme', 'Yeni klasör ve bağlantı değişimi', 'Kontroller', 'Kalır ya da geri alınır'],
    secs: [
      ['Sürüm başına bir klasör', 'Her sitenin bir sürüm klasörü ve web sunucusunun izlediği "current" adlı bir bağlantısı vardır. Dağıtım yeni derlemeyi yeni bir klasöre yükler, ardından bağlantıyı taşır. Linux’ta bu taşıma atomiktir: her ziyaretçi önceki ya da yeni sürümü alır, asla karışımını almaz. Son birkaç sürüm diskte kalır ve tek komutla geri dönülür.'],
      ['Test ettiğiniz commit’i yayınlayın', 'Önce kodu gönderin, sonra o commit’in temiz bir kopyasından dağıtın. Bağlantı değişmeden önce canlı sürümün gelen sürümün atası olduğu doğrulanır, böylece başkasının işi ezilmez. İstenen commit tam olarak yayınlanamıyorsa dağıtım açık bir mesajla başarısız olur.'],
      ['Derlemeyi müşterilerden uzak yapın', 'Az sayıda sunucuda en büyük risk çoğu zaman kendi dağıtımınızdır. Derlemeler başka makinelerde koşar ve ağdan yalnızca değişen dosyalar geçer. Her kilit tek bir kaynağı korur, bu yüzden hiçbir şeyi paylaşmayan siteler aynı anda dağıtılır.'],
      ['Başarısız dağıtımın ne yaptığını söyleyin', 'Bağlantı değişmeden önceki hatayla sonraki hata farklı yanıt ister, çıkış kodu ikisini ayırır. Önceki sürüm hâlâ hizmet veriyorsa geri alma başlamaz. Başladığında ise değişimden hemen önce kaydedilen sürüme döner.'],
      ['Bir ziyaretçi gibi kontrol edin', 'Yeşil bir gösterge yalnızca bir iddiadır. Her yayından sonra sitenin durumuna ve sürümüne bakarım, canlı commit’in uyuştuğunu doğrularım ve değişikliğin dokunduğu sayfaları isterim.'],
    ] },
  { lang: 'ru', name: 'Русский', short: 'Выкладка без простоя на нескольких ВМ',
    h1: 'Как выкладывать без простоя на нескольких виртуальных машинах',
    d: 'Отдельная папка на каждый выпуск, атомарная смена ссылки, проверки с автоматическим откатом и выкладки, которые называют точный коммит, который публикуют.',
    sum: 'В CloudVerg больше десятка работающих продуктов делят несколько серверов Linux и выкладываются одинаково. Каждый выпуск идёт в свою папку, ссылка переключается на неё за один шаг, а проверки решают, останется ли он.',
    ui: ['Главная', 'Руководства', 'Путь выкладки', 'Читать дальше', 'Полная версия на английском', 'Расскажите, что вы запускаете и где застревает', 'Другие языки'],
    dg: ['Отправленный коммит', 'Сборка на другой машине', 'Новая папка и смена ссылки', 'Проверки', 'Остаётся или откат'],
    secs: [
      ['Папка на каждый выпуск', 'У каждого сайта есть папка выпусков и ссылка с именем "current", на которую смотрит веб-сервер. Выкладка загружает новую сборку в новую папку и затем переносит ссылку. В Linux этот перенос атомарен: посетитель получает прежнюю версию или новую, но никогда смесь. Последние выпуски остаются на диске, и одна команда возвращает назад.'],
      ['Публикуйте тот коммит, который проверили', 'Сначала код отправляется, затем выкладка идёт из чистой копии этого коммита. Перед сменой ссылки проверяется, что работающая версия является предком приходящей, чтобы не затереть чужую работу. Если выкладка не может опубликовать ровно запрошенный коммит, она завершается с понятным сообщением.'],
      ['Собирайте вдали от клиентских серверов', 'Когда серверов мало, главный риск часто в самой выкладке. Сборки идут на других машинах, а по сети передаётся только то, что изменилось. Каждая блокировка защищает один ресурс, поэтому сайты, ничего не делящие между собой, выкладываются одновременно.'],
      ['Говорите, что сделала неудачная выкладка', 'Ошибка до смены ссылки и ошибка после требуют разных действий, поэтому код возврата их различает. Если прежняя версия ещё обслуживает посетителей, откат не запускается. Когда запускается, он возвращает выпуск, записанный прямо перед сменой.'],
      ['Проверяйте как посетитель', 'Зелёная панель это лишь заявление. После каждого выпуска я проверяю состояние и версию сайта, убеждаюсь, что работающий коммит совпадает, и запрашиваю страницы, которых коснулось изменение.'],
    ] },
  { lang: 'bn', name: 'বাংলা', short: 'কয়েকটি VM-এ বিনা বিরতিতে ডিপ্লয়',
    h1: 'কয়েকটি ভার্চুয়াল মেশিনে বিনা ডাউনটাইমে ডিপ্লয় করবেন কীভাবে',
    d: 'প্রতি রিলিজের আলাদা ফোল্ডার, লিংকের অ্যাটমিক বদল, স্বয়ংক্রিয় রোলব্যাকসহ যাচাই, আর কোন কমিট প্রকাশ করছে তা স্পষ্ট বলা ডিপ্লয়।',
    sum: 'CloudVerg-এ এক ডজনরের বেশি চালু পণ্য কয়েকটি Linux সার্ভার ভাগ করে নেয় এবং সবগুলো একই নিয়মে ডিপ্লয় হয়। প্রতি রিলিজ যায় নিজের ফোল্ডারে, একটি লিংক এক ধাপে সেখানে সরে যায়, আর যাচাই ঠিক করে রিলিজটি থাকবে কি না।',
    ui: ['প্রথম পাতা', 'গাইড', 'একটি ডিপ্লয়ের পথ', 'আরও পড়ুন', 'ইংরেজিতে সম্পূর্ণ সংস্করণ', 'আপনি কী চালান আর কোথায় আটকে যান তা জানান', 'অন্য ভাষা'],
    dg: ['পুশ করা কমিট', 'অন্য মেশিনে বিল্ড', 'নতুন ফোল্ডার ও লিংক বদল', 'যাচাই', 'থাকে বা ফিরে যায়'],
    secs: [
      ['প্রতি রিলিজের জন্য একটি ফোল্ডার', 'প্রতিটি সাইটের একটি রিলিজ ফোল্ডার আর "current" নামের একটি লিংক থাকে, যেটি ওয়েব সার্ভার অনুসরণ করে। ডিপ্লয় নতুন বিল্ড নতুন ফোল্ডারে তুলে তারপর লিংকটি সরায়। Linux-এ এই সরণ অ্যাটমিক: প্রত্যেক দর্শক আগের সংস্করণ বা নতুনটি পায়, দুটোর মিশ্রণ কখনো নয়। শেষ কয়েকটি রিলিজ ডিস্কে থাকে আর একটি কমান্ডে ফিরে যাওয়া যায়।'],
      ['যে কমিট পরীক্ষা করেছেন সেটিই প্রকাশ করুন', 'আগে কোড পুশ করুন, তারপর ওই কমিটের পরিষ্কার কপি থেকে ডিপ্লয় করুন। লিংক বদলানোর আগে নিশ্চিত করা হয় চালু সংস্করণটি আসন্নটির পূর্বপুরুষ কি না, যাতে অন্যের কাজ মুছে না যায়। চাওয়া কমিট ঠিক যেমন আছে তেমন প্রকাশ করা না গেলে ডিপ্লয় স্পষ্ট বার্তা দিয়ে ব্যর্থ হয়।'],
      ['গ্রাহকের মেশিন থেকে দূরে বিল্ড করুন', 'সার্ভার কম হলে সবচেয়ে বড় ঝুঁকি প্রায়ই নিজের ডিপ্লয়। বিল্ড চলে অন্য মেশিনে আর নেটওয়ার্কে যায় শুধু বদলে যাওয়া ফাইল। প্রতিটি লক একটি মাত্র সম্পদ রক্ষা করে, তাই যেসব সাইটের কিছুই সাধারণ নেই সেগুলো একসঙ্গে ডিপ্লয় হয়।'],
      ['ব্যর্থ ডিপ্লয় কী করল তা বলুন', 'লিংক বদলানোর আগের ব্যর্থতা আর পরের ব্যর্থতার উত্তর আলাদা, তাই এক্সিট কোড দুটোকে আলাদা করে। আগের সংস্করণ সেবা দিয়ে চললে কোনো রোলব্যাক শুরু হয় না। শুরু হলে সেটি বদলের ঠিক আগে লেখা রিলিজে ফিরে যায়।'],
      ['দর্শকের মতো যাচাই করুন', 'সবুজ ড্যাশবোর্ড একটাই দাবি। প্রতিটি রিলিজের পর সাইটের স্বাস্থ্য ও সংস্করণ দেখি, চালু কমিট মেলে কি না নিশ্চিত করি, আর পরিবর্তন যেসব পাতায় লেগেছে সেগুলো চেয়ে দেখি।'],
    ] },
  { lang: 'vi', name: 'Tiếng Việt', short: 'Triển khai không gián đoạn trên vài VM',
    h1: 'Cách triển khai không gián đoạn trên một vài máy ảo',
    d: 'Mỗi bản phát hành một thư mục, đổi liên kết theo một bước nguyên tử, kiểm tra kèm tự động quay lui, và mỗi lần triển khai nói rõ commit nào đang được phát hành.',
    sum: 'Tại CloudVerg, hơn một chục sản phẩm đang chạy dùng chung vài máy chủ Linux và đều triển khai theo cùng một cách. Mỗi bản phát hành vào thư mục riêng, một liên kết chuyển sang đó trong một bước, và các bước kiểm tra quyết định bản đó có ở lại hay không.',
    ui: ['Trang chủ', 'Hướng dẫn', 'Hành trình của một lần triển khai', 'Đọc tiếp', 'Bản đầy đủ bằng tiếng Anh', 'Cho tôi biết bạn chạy gì và vướng ở đâu', 'Ngôn ngữ khác'],
    dg: ['Commit đã đẩy', 'Build trên máy khác', 'Thư mục mới và đổi liên kết', 'Kiểm tra', 'Giữ lại hoặc quay lui'],
    secs: [
      ['Mỗi bản phát hành một thư mục', 'Mỗi trang có một thư mục phát hành và một liên kết tên "current" mà máy chủ web trỏ tới. Việc triển khai đưa bản build mới vào một thư mục mới rồi dời liên kết. Trên Linux thao tác dời này là nguyên tử: mỗi khách truy cập nhận bản cũ hoặc bản mới, không bao giờ là bản trộn. Vài bản phát hành gần nhất vẫn nằm trên đĩa và một lệnh đưa về lại.'],
      ['Phát hành đúng commit đã kiểm thử', 'Đẩy mã lên trước, rồi triển khai từ một bản sao sạch của commit đó. Trước khi đổi liên kết, hệ thống xác nhận bản đang chạy là tổ tiên của bản sắp tới để không ghi đè công việc của người khác. Nếu không phát hành được đúng commit được yêu cầu, nó dừng lại với thông báo rõ ràng.'],
      ['Build tránh xa máy phục vụ khách', 'Khi có ít máy chủ, rủi ro lớn nhất thường chính là lần triển khai của bạn. Việc build chạy trên máy khác và qua mạng chỉ có những tệp đã thay đổi đi qua. Mỗi khóa bảo vệ một tài nguyên duy nhất, nên các trang không chia sẻ gì với nhau được triển khai cùng lúc.'],
      ['Nói rõ lần triển khai lỗi đã làm gì', 'Lỗi trước khi đổi liên kết và lỗi sau khi đổi cần cách xử lý khác nhau, nên mã thoát phân biệt hai trường hợp. Nếu bản cũ vẫn đang phục vụ thì không bắt đầu quay lui. Khi quay lui, nó trở về bản phát hành được ghi lại ngay trước lúc đổi.'],
      ['Kiểm tra như một khách truy cập', 'Bảng điều khiển màu xanh chỉ là lời khẳng định. Sau mỗi lần phát hành, tôi xem tình trạng và phiên bản của trang, xác nhận commit đang chạy khớp, rồi yêu cầu chính những trang mà thay đổi có đụng tới.'],
    ] },
  { lang: 'pl', name: 'Polski', short: 'Wdrożenia bez przestojów na kilku VM',
    h1: 'Jak wdrażać bez przestojów na kilku maszynach wirtualnych',
    d: 'Katalog na każde wydanie, atomowe przełączenie dowiązania, sprawdzenia z automatycznym wycofaniem i wdrożenia, które nazywają dokładny commit, jaki publikują.',
    sum: 'W CloudVerg ponad tuzin produktów na produkcji dzieli kilka serwerów Linux i wszystkie wdrażają się tak samo. Każde wydanie trafia do własnego katalogu, dowiązanie przełącza się na nie w jednym kroku, a sprawdzenia decydują, czy zostanie.',
    ui: ['Start', 'Poradniki', 'Droga wdrożenia', 'Czytaj dalej', 'Pełna wersja po angielsku', 'Napisz, co prowadzisz i gdzie się zacina', 'Inne języki'],
    dg: ['Wysłany commit', 'Budowa na innej maszynie', 'Nowy katalog i przełączenie dowiązania', 'Sprawdzenia', 'Zostaje albo wycofanie'],
    secs: [
      ['Katalog na każde wydanie', 'Każda strona ma katalog wydań i dowiązanie o nazwie "current", za którym idzie serwer WWW. Wdrożenie wgrywa nową budowę do świeżego katalogu, a potem przenosi dowiązanie. W Linuxie to przeniesienie jest atomowe: odwiedzający dostaje poprzednią albo nową wersję, nigdy mieszankę. Ostatnie wydania zostają na dysku, a jedno polecenie cofa zmiany.'],
      ['Publikuj commit, który sprawdziłeś', 'Najpierw wypchnij kod, potem wdrażaj z czystej kopii tego commita. Przed przełączeniem dowiązania wdrożenie sprawdza, czy działająca wersja jest przodkiem nadchodzącej, żeby nie nadpisać czyjejś pracy. Jeśli nie da się opublikować dokładnie żądanego commita, wdrożenie kończy się z czytelnym komunikatem.'],
      ['Buduj z dala od maszyn klientów', 'Przy kilku serwerach największym ryzykiem bywa własne wdrożenie. Budowy lecą na innych maszynach, a siecią płynie tylko to, co się zmieniło. Każda blokada chroni jeden zasób, więc strony, które niczego nie dzielą, wdrażają się jednocześnie.'],
      ['Powiedz, co zrobiło nieudane wdrożenie', 'Porażka przed przełączeniem dowiązania i porażka po nim wymagają innych reakcji, dlatego kod wyjścia je rozróżnia. Jeśli poprzednia wersja wciąż obsługuje ruch, wycofanie się nie zaczyna. Gdy się zacznie, wraca do wydania zapisanego tuż przed przełączeniem.'],
      ['Sprawdzaj jak odwiedzający', 'Zielony panel to tylko deklaracja. Po każdym wydaniu sprawdzam stan i wersję strony, potwierdzam, że działający commit się zgadza, i proszę o strony, których dotknęła zmiana.'],
    ] },
  { lang: 'nl', name: 'Nederlands', short: 'Uitrollen zonder downtime op enkele servers',
    h1: 'Hoe je zonder downtime uitrolt op een handvol virtuele machines',
    d: 'Een map per release, een atomaire linkwissel, controles met automatische terugrol en uitrollen die de exacte commit noemen die ze publiceren.',
    sum: 'Bij CloudVerg delen meer dan twaalf producten in productie een paar Linux-servers en ze rollen allemaal op dezelfde manier uit. Elke release krijgt een eigen map, een link wijst in één stap naar die map en controles bepalen of hij blijft.',
    ui: ['Home', 'Gidsen', 'De route van een uitrol', 'Verder lezen', 'Volledige versie in het Engels', 'Vertel me wat je draait en waar het vastloopt', 'Andere talen'],
    dg: ['Gepushte commit', 'Bouwen op een andere machine', 'Nieuwe map en linkwissel', 'Controles', 'Blijft of rollen terug'],
    secs: [
      ['Een map per release', 'Elke site heeft een releasemap en een link met de naam "current" die de webserver volgt. De uitrol zet de nieuwe build in een nieuwe map en verplaatst daarna de link. Op Linux is die verplaatsing atomair: elke bezoeker krijgt de vorige versie of de nieuwe, nooit een mengeling. De laatste paar releases blijven op schijf staan en één commando gaat terug.'],
      ['Publiceer de commit die je testte', 'Push eerst de code en rol daarna uit vanuit een schone kopie van die commit. Voordat de link wisselt, controleert de uitrol of de live versie een voorouder is van de versie die aankomt, zodat het werk van iemand anders niet wordt overschreven. Kan de uitrol niet precies de gevraagde commit publiceren, dan stopt hij met een duidelijke melding.'],
      ['Bouw ver weg van klantservers', 'Met weinig servers is je eigen uitrol vaak het grootste risico. Builds draaien op andere machines en over het netwerk gaat alleen wat veranderd is. Elke vergrendeling beschermt één bron, dus sites die niets delen rollen tegelijk uit.'],
      ['Zeg wat een mislukte uitrol deed', 'Een fout voor de linkwissel vraagt een ander antwoord dan een fout erna, en de exitcode scheidt de twee. Serveert de vorige versie nog, dan start geen terugrol. Start die wel, dan gaat hij terug naar de release die vlak voor de wissel is vastgelegd.'],
      ['Controleer zoals een bezoeker', 'Een groen dashboard is een bewering. Na elke release controleer ik de status en versie van de site, bevestig ik dat de live commit klopt en vraag ik de pagina’s op die de wijziging raakten.'],
    ] },
  { lang: 'th', name: 'ไทย', short: 'ดีพลอยโดยไม่มีดาวน์ไทม์บน VM ไม่กี่เครื่อง',
    h1: 'วิธีดีพลอยโดยไม่มีช่วงเว็บล่มบนเครื่องเสมือนไม่กี่เครื่อง',
    d: 'โฟลเดอร์แยกตามรีลีส สลับลิงก์ในขั้นตอนเดียว การตรวจสุขภาพพร้อมย้อนกลับอัตโนมัติ และการดีพลอยที่ระบุคอมมิตที่เผยแพร่จริงบนเซิร์ฟเวอร์ไม่กี่เครื่อง',
    sum: 'ที่ CloudVerg ผลิตภัณฑ์ที่ใช้งานจริงกว่าสิบตัวใช้เซิร์ฟเวอร์ Linux ไม่กี่เครื่องร่วมกัน และดีพลอยด้วยวิธีเดียวกันทั้งหมด แต่ละรีลีสอยู่ในโฟลเดอร์ของตัวเอง ลิงก์สลับไปที่โฟลเดอร์นั้นในขั้นตอนเดียว และการตรวจสุขภาพเป็นตัวตัดสินว่าจะเก็บไว้หรือไม่',
    ui: ['หน้าแรก', 'คู่มือ', 'เส้นทางการดีพลอย', 'อ่านต่อ', 'ฉบับเต็มภาษาอังกฤษ', 'บอกว่าคุณรันอะไรและติดขัดตรงไหน', 'ภาษาอื่น'],
    dg: ['คอมมิตที่พุชแล้ว', 'บิลด์บนเครื่องอื่น', 'โฟลเดอร์ใหม่และสลับลิงก์', 'การตรวจสุขภาพ', 'เก็บไว้หรือย้อนกลับ'],
    secs: [
      ['หนึ่งโฟลเดอร์ต่อหนึ่งรีลีส', 'แต่ละเว็บไซต์มีโฟลเดอร์รีลีสและลิงก์ชื่อ "current" ที่เว็บเซิร์ฟเวอร์ชี้ตาม การดีพลอยอัปโหลดบิลด์ใหม่ไปยังโฟลเดอร์ใหม่แล้วย้ายลิงก์ บน Linux การย้ายนี้ทำในขั้นตอนเดียว ผู้เข้าชมจะได้เวอร์ชันเก่าหรือเวอร์ชันใหม่ ไม่มีทางได้ส่วนผสม รีลีสล่าสุดไม่กี่ชุดยังอยู่ในดิสก์และย้อนกลับได้ด้วยคำสั่งเดียว'],
      ['เผยแพร่คอมมิตที่คุณทดสอบแล้ว', 'พุชโค้ดก่อน แล้วดีพลอยจากสำเนาที่สะอาดของคอมมิตนั้น ก่อนสลับลิงก์ การดีพลอยจะตรวจว่าเวอร์ชันที่ใช้งานอยู่เป็นบรรพบุรุษของเวอร์ชันที่กำลังจะมาถึง เพื่อไม่ให้ไปทับงานของคนอื่น ถ้าไม่สามารถเผยแพร่คอมมิตที่ขอให้ตรงได้ การดีพลอยจะล้มเหลวพร้อมข้อความที่ชัดเจน'],
      ['บิลด์ให้ห่างจากเครื่องของลูกค้า', 'เมื่อมีเซิร์ฟเวอร์น้อย ความเสี่ยงที่ใหญ่ที่สุดมักเป็นการดีพลอยของตัวคุณเอง บิลด์รันบนเครื่องอื่น และส่งผ่านเครือข่ายเฉพาะไฟล์ที่เปลี่ยน แม่กุญแจแต่ละอันปกป้องทรัพยากรเดียว เว็บไซต์ที่ไม่ใช้ร่วมกันจึงดีพลอยพร้อมกันได้'],
      ['บอกว่าการดีพลอยที่ล้มเหลวทำอะไรไปบ้าง', 'ความล้มเหลวก่อนสลับลิงก์กับหลังสลับลิงก์ต้องรับมือต่างกัน รหัสออกจึงแยกสองกรณีออกจากกัน ถ้าเวอร์ชันก่อนยังให้บริการอยู่ ก็ไม่เริ่มย้อนกลับ เมื่อเริ่มย้อนกลับจะกลับไปยังรีลีสที่บันทึกไว้ก่อนสลับลิงก์ทันที'],
      ['ตรวจเหมือนผู้เข้าชม', 'แดชบอร์ดสีเขียวเป็นเพียงคำกล่าวอ้าง หลังทุกการเผยแพร่ฉันตรวจสถานะและเวอร์ชันของเว็บไซต์ ยืนยันว่าคอมมิตที่ใช้งานตรงกัน และเรียกดูหน้าที่การเปลี่ยนแปลงไปแตะต้อง'],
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
      path, lang: t.lang, dir: t.dir, title: `${t.short} | Mark DeLeap King`, description: t.d, current: '/writing/', type: 'article', og: 'og/generic.png', headExtra: intlHreflang(), body,
      ld: [{
        '@context': 'https://schema.org', '@type': 'TechArticle', '@id': `${url}#article`, headline: t.h1, description: t.d, url, mainEntityOfPage: url, inLanguage: t.lang, ...dates,
        translationOfWork: { '@id': `${SITE.url}${BASE}#article` }, isPartOf: { '@id': `${SITE.url}/#website` },
        author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: `${SITE.url}/about/` },
        publisher: { '@type': 'Person', name: SITE.name, '@id': `${SITE.url}/#person` },
      }, breadcrumbLd([[home, '/'], [guides, '/guides/'], [t.short, path]])],
    };
  });
}
