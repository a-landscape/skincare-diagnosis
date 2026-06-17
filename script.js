/**
 * 敏感肌スキンケア診断
 * HTML / CSS / JavaScriptのみで動作する診断ツールです。
 * 設定・質問・結果文言は、このファイル上部の定数だけを編集すれば変更できます。
 */

/**
 * サイト全体の設定値
 * CTAリンクはここだけ変更すれば、全タイプのボタンに反映されます。
 */
const CONFIG = {
  siteName: "敏感肌スキンケア診断",
  shareHashTag: "敏感肌スキンケア診断",
  ctaLinks: {
    skinConsultationLine: "https://example.com/line"
  },
  ctaLabels: {
    skinConsultationLine: "無料肌相談LINEに登録する"
  }
};

/**
 * 診断タイプの優先順位
 * 同点の場合は、この配列の上にあるタイプを優先して表示します。
 */
const TYPE_PRIORITY = [
  "redness",
  "dryness",
  "simple",
  "pores",
  "dullness"
];

/**
 * 質問データ
 * scoreには、該当タイプへ加算する点数を指定します。
 */
const QUESTIONS = [
  {
    text: "今の肌で、いちばん気になっていることは？",
    choices: [
      {
        text: "乾燥してつっぱりやすい",
        score: { dryness: 2 }
      },
      {
        text: "赤みやヒリつきが出やすい",
        score: { redness: 2 }
      },
      {
        text: "毛穴やざらつきが気になる",
        score: { pores: 2 }
      },
      {
        text: "くすみや疲れた印象が気になる",
        score: { dullness: 2 }
      }
    ]
  },
  {
    text: "スキンケア後の肌は、どんな状態になりやすい？",
    choices: [
      {
        text: "しっとりしたと思っても、すぐ乾く",
        score: { dryness: 2 }
      },
      {
        text: "しみる・赤くなることがある",
        score: { redness: 2 }
      },
      {
        text: "ベタつくのに部分的に乾く",
        score: { pores: 1, simple: 1 }
      },
      {
        text: "何が合っているのかよくわからない",
        score: { simple: 2 }
      }
    ]
  },
  {
    text: "新しい化粧品を試すときの気持ちは？",
    choices: [
      {
        text: "楽しみだけど、肌荒れしないか不安",
        score: { redness: 2 }
      },
      {
        text: "保湿力があるかをまず見る",
        score: { dryness: 2 }
      },
      {
        text: "口コミを見すぎて決められない",
        score: { simple: 2 }
      },
      {
        text: "毛穴や透明感への効果が気になる",
        score: { pores: 1, dullness: 1 }
      }
    ]
  },
  {
    text: "朝起きたときの肌に近いのは？",
    choices: [
      {
        text: "頬や口まわりが乾いている",
        score: { dryness: 2 }
      },
      {
        text: "赤みが残っていることがある",
        score: { redness: 2 }
      },
      {
        text: "小鼻やあごがざらつく",
        score: { pores: 2 }
      },
      {
        text: "顔色がどんより見える",
        score: { dullness: 2 }
      }
    ]
  },
  {
    text: "普段のスキンケアで、ついやりがちなことは？",
    choices: [
      {
        text: "乾燥が怖くて重ね塗りしがち",
        score: { dryness: 1, simple: 1 }
      },
      {
        text: "刺激が怖くて何も変えられない",
        score: { redness: 2 }
      },
      {
        text: "毛穴ケアを頑張りすぎる",
        score: { pores: 2 }
      },
      {
        text: "良さそうなものを色々試してしまう",
        score: { simple: 2 }
      }
    ]
  },
  {
    text: "洗顔後の肌はどう感じる？",
    choices: [
      {
        text: "すぐ保湿しないとつっぱる",
        score: { dryness: 2 }
      },
      {
        text: "ピリッとしたり赤くなりやすい",
        score: { redness: 2 }
      },
      {
        text: "ざらつきや角栓が気になる",
        score: { pores: 2 }
      },
      {
        text: "特に悪くないけど、なんとなく冴えない",
        score: { dullness: 2 }
      }
    ]
  },
  {
    text: "スキンケア選びで重視したいことは？",
    choices: [
      {
        text: "とにかくうるおいを守りたい",
        score: { dryness: 2 }
      },
      {
        text: "刺激をできるだけ避けたい",
        score: { redness: 2 }
      },
      {
        text: "肌をなめらかに整えたい",
        score: { pores: 2 }
      },
      {
        text: "シンプルで続けやすいものがいい",
        score: { simple: 2 }
      }
    ]
  },
  {
    text: "最近の肌状態に影響していそうなことは？",
    choices: [
      {
        text: "睡眠不足や疲れ",
        score: { dullness: 2 }
      },
      {
        text: "季節の変わり目や花粉",
        score: { redness: 2 }
      },
      {
        text: "エアコンや乾燥した空気",
        score: { dryness: 2 }
      },
      {
        text: "マスクやメイク残り",
        score: { pores: 2 }
      }
    ]
  },
  {
    text: "今いちばん欲しいサポートは？",
    choices: [
      {
        text: "自分に合う保湿ケアを知りたい",
        score: { dryness: 2 }
      },
      {
        text: "肌が荒れにくい選び方を知りたい",
        score: { redness: 2 }
      },
      {
        text: "毛穴やざらつきの整え方を知りたい",
        score: { pores: 2 }
      },
      {
        text: "何から見直せばいいか整理したい",
        score: { simple: 2 }
      }
    ]
  }
];

/**
 * 診断結果データ
 * ctaKeyはCONFIG.ctaLinks / CONFIG.ctaLabelsと連動しています。
 */
const RESULTS = {
  dryness: {
    title: "乾燥ゆらぎ防衛タイプ",
    description:
      "うるおい不足を感じやすく、季節や環境の変化で肌がゆらぎやすいタイプです。\n保湿を重ねるより、肌に必要なものを見極めて守るケアが大切。\nまずは刺激を増やさず、うるおいを逃がしにくい土台づくりから整えていきましょう。",
    ctaKey: "skinConsultationLine",
    reason:
      "乾燥が気になると、ついアイテムを足したくなります。でも敏感肌の場合、増やすほど合わない成分に出会う可能性も上がります。無料肌相談LINEなら、今のケアを整理しながら、無理なく保湿の方向性を見直せます。",
    fitList: [
      "頬や口まわりがつっぱりやすい人",
      "保湿してもすぐ乾くと感じる人",
      "季節の変わり目に肌が不安定になりやすい人",
      "何を足せばいいか迷っている人"
    ],
    benefit:
      "今の乾燥原因を整理できると、やみくもに高保湿アイテムを買い足す必要が減ります。肌に合う保湿の方向性が見えるだけでも、スキンケア選びの迷子時間をかなり短縮できます。",
    message:
      "乾燥対策は、気合いで塗りたくる競技ではありません。肌が求めているケアを一度整理するだけで、遠回りを減らせます。",
    nextAction:
      "まずは今使っている化粧水・乳液・クリームを確認して、無料肌相談LINEで肌状態を相談してみましょう。"
  },
  redness: {
    title: "赤みヒリつき警戒タイプ",
    description:
      "刺激に反応しやすく、赤み・ヒリつき・かゆみが出やすいタイプです。\n攻めたケアより、まずは肌を落ち着かせる守りのケアが向いています。\n新しいアイテムを増やす前に、刺激になりやすい習慣を整理することが大切です。",
    ctaKey: "skinConsultationLine",
    reason:
      "赤みやヒリつきが出やすい肌は、自己判断で次々と試すほど混乱しやすくなります。無料肌相談LINEでは、今の肌状態と使っているアイテムを整理しながら、刺激を避けるケアの方向性を相談できます。",
    fitList: [
      "化粧品がしみることがある人",
      "季節や花粉で赤みが出やすい人",
      "新しい商品を試すのが不安な人",
      "肌荒れ後の立て直し方を知りたい人"
    ],
    benefit:
      "肌が敏感に傾いているときは、足し算より引き算が役立つことがあります。早めに見直すことで、合わないケアを続けてしまうリスクを減らせます。",
    message:
      "肌がピリついているときに美容成分を総動員するのは、火災報知器が鳴っている部屋でアロマを焚くようなものです。まず落ち着かせましょう。",
    nextAction:
      "刺激を感じたアイテムやタイミングをメモして、無料肌相談LINEで相談してみましょう。"
  },
  pores: {
    title: "毛穴ざらつき整理タイプ",
    description:
      "小鼻・あご・頬の毛穴やざらつきが気になりやすいタイプです。\nただし敏感肌の場合、強い角質ケアや洗いすぎは逆効果になることもあります。\n肌に負担をかけず、なめらかさを育てるケアを選ぶことが大切です。",
    ctaKey: "skinConsultationLine",
    reason:
      "毛穴ケアは、頑張るほど洗いすぎ・こすりすぎに寄りやすい分野です。無料肌相談LINEなら、今のケアが肌負担になっていないかを確認しながら、敏感肌でも続けやすい整え方を相談できます。",
    fitList: [
      "小鼻やあごのざらつきが気になる人",
      "毛穴ケアを頑張ると肌が荒れやすい人",
      "洗顔やクレンジング選びに迷っている人",
      "なめらかな肌印象を目指したい人"
    ],
    benefit:
      "毛穴悩みの原因を整理すると、必要以上に強いケアを選ばずに済みます。肌への負担を減らしながら、続けやすいケアに切り替えやすくなります。",
    message:
      "毛穴は敵ではありません。とはいえ、鏡の前で小鼻を凝視し続けると急に宿敵みたいに見えてくるので、距離感は大事です。",
    nextAction:
      "洗顔・クレンジング・角質ケアの頻度を確認して、無料肌相談LINEで相談してみましょう。"
  },
  dullness: {
    title: "くすみ疲れ肌リセットタイプ",
    description:
      "肌色がどんより見えたり、疲れた印象が出やすいタイプです。\n乾燥・睡眠不足・摩擦・ケア不足など、複数の要因が重なっている可能性があります。\nまずは肌に負担をかけず、透明感を邪魔している習慣を見直すことが大切です。",
    ctaKey: "skinConsultationLine",
    reason:
      "くすみ悩みは原因がひとつに決めにくく、自己判断だと美白ケアだけに偏りがちです。無料肌相談LINEなら、乾燥・生活リズム・摩擦なども含めて、今の肌に合う見直しポイントを相談できます。",
    fitList: [
      "顔色が暗く見えやすい人",
      "疲れて見られることが増えた人",
      "透明感ケアをしたいけど刺激が不安な人",
      "スキンケアと生活習慣を一度整理したい人"
    ],
    benefit:
      "くすみの原因を整理すると、今必要なケアと後回しでいいケアが見えやすくなります。無理に攻めたケアを選ばず、肌に合う順番で整えられます。",
    message:
      "くすみ対策でいきなり強いケアに飛びつくのは、眠い日に栄養ドリンクだけで人生を突破しようとする感じです。まず原因を分けましょう。",
    nextAction:
      "乾燥・睡眠・摩擦・メイク落としの状態を振り返り、無料肌相談LINEで相談してみましょう。"
  },
  simple: {
    title: "シンプルケア迷子タイプ",
    description:
      "情報やアイテムが多すぎて、何が自分に合うのか迷いやすいタイプです。\n敏感肌さんは、流行のケアを足すよりも、まず今のケアを整理することが近道。\n少ないステップでも納得して続けられるケアを作ることが大切です。",
    ctaKey: "skinConsultationLine",
    reason:
      "スキンケア情報が多いほど、正解探しで疲れやすくなります。無料肌相談LINEでは、今使っているアイテムや悩みを整理しながら、あなたに必要なケアの優先順位を相談できます。",
    fitList: [
      "口コミを見すぎて決められない人",
      "アイテムを増やしても手応えがない人",
      "何から変えるべきかわからない人",
      "できるだけシンプルに整えたい人"
    ],
    benefit:
      "ケアの優先順位がわかると、不要な買い足しや迷いが減ります。毎日のスキンケアがシンプルになると、続ける負担も軽くなります。",
    message:
      "成分表と口コミを読み続けても、ある日突然スキンケアの神託が降りてくるわけではありません。一度、整理しましょう。",
    nextAction:
      "今使っているアイテムを一覧にして、無料肌相談LINEで必要なケアを相談してみましょう。"
  }
};

/**
 * 画面要素を取得します。
 */
const startScreen = document.getElementById("startScreen");
const questionScreen = document.getElementById("questionScreen");
const resultScreen = document.getElementById("resultScreen");

const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");
const restartButton = document.getElementById("restartButton");

const progressCount = document.getElementById("progressCount");
const progressFill = document.getElementById("progressFill");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const choices = document.getElementById("choices");

const resultTitle = document.getElementById("resultTitle");
const resultDescription = document.getElementById("resultDescription");
const resultCtaTop = document.getElementById("resultCtaTop");
const resultCtaBottom = document.getElementById("resultCtaBottom");
const resultReason = document.getElementById("resultReason");
const resultFitList = document.getElementById("resultFitList");
const resultBenefit = document.getElementById("resultBenefit");
const resultMessage = document.getElementById("resultMessage");
const resultNextAction = document.getElementById("resultNextAction");
const shareButton = document.getElementById("shareButton");

/**
 * 診断状態を管理します。
 */
let currentQuestionIndex = 0;
let selectedAnswers = [];

/**
 * 指定した画面だけを表示します。
 */
function showScreen(targetScreen) {
  [startScreen, questionScreen, resultScreen].forEach((screen) => {
    screen.classList.remove("screen-active");
  });

  targetScreen.classList.add("screen-active");
}

/**
 * 診断を開始します。
 */
function startDiagnosis() {
  currentQuestionIndex = 0;
  selectedAnswers = [];
  showQuestion();
  showScreen(questionScreen);
}

/**
 * 現在の質問を表示します。
 */
function showQuestion() {
  const question = QUESTIONS[currentQuestionIndex];
  const totalQuestions = QUESTIONS.length;
  const savedAnswerIndex = selectedAnswers[currentQuestionIndex];

  progressCount.textContent = `${currentQuestionIndex + 1} / ${totalQuestions}問`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / totalQuestions) * 100}%`;
  questionNumber.textContent = `Question ${String(currentQuestionIndex + 1).padStart(2, "0")}`;
  questionText.textContent = question.text;

  choices.innerHTML = "";

  question.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = choice.text;

    if (savedAnswerIndex === choiceIndex) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectChoice(choiceIndex, button);
    });

    choices.appendChild(button);
  });

  backButton.disabled = currentQuestionIndex === 0;
}

/**
 * 選択肢を選んだときの処理です。
 * クリック直後にハイライトし、少し待って次の質問へ進みます。
 */
function selectChoice(choiceIndex, clickedButton) {
  const allChoiceButtons = choices.querySelectorAll(".choice-button");

  allChoiceButtons.forEach((button) => {
    button.classList.remove("selected");
    button.disabled = true;
  });

  clickedButton.classList.add("selected");
  selectedAnswers[currentQuestionIndex] = choiceIndex;

  setTimeout(() => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      currentQuestionIndex += 1;
      showQuestion();
    } else {
      showResult();
    }
  }, 280);
}

/**
 * 前の質問へ戻ります。
 */
function goBackQuestion() {
  if (currentQuestionIndex === 0) return;

  currentQuestionIndex -= 1;
  showQuestion();
}

/**
 * 回答内容からタイプ別スコアを集計します。
 */
function calculateScores() {
  const scores = {};

  TYPE_PRIORITY.forEach((type) => {
    scores[type] = 0;
  });

  selectedAnswers.forEach((answerIndex, questionIndex) => {
    const selectedChoice = QUESTIONS[questionIndex].choices[answerIndex];

    Object.entries(selectedChoice.score).forEach(([type, point]) => {
      scores[type] += point;
    });
  });

  return scores;
}

/**
 * スコアから診断タイプを決定します。
 * 同点の場合はTYPE_PRIORITYの順番を優先します。
 */
function decideResultType(scores) {
  let bestType = TYPE_PRIORITY[0];
  let bestScore = scores[bestType];

  TYPE_PRIORITY.forEach((type) => {
    if (scores[type] > bestScore) {
      bestType = type;
      bestScore = scores[type];
    }
  });

  return bestType;
}

/**
 * 結果画面を表示します。
 */
function showResult() {
  const scores = calculateScores();
  const resultType = decideResultType(scores);
  const result = RESULTS[resultType];

  const ctaUrl = CONFIG.ctaLinks[result.ctaKey];
  const ctaLabel = CONFIG.ctaLabels[result.ctaKey];

  resultTitle.textContent = result.title;
  resultDescription.textContent = result.description;

  resultCtaTop.href = ctaUrl;
  resultCtaBottom.href = ctaUrl;
  resultCtaTop.textContent = ctaLabel;
  resultCtaBottom.textContent = ctaLabel;

  resultReason.textContent = result.reason;
  resultBenefit.textContent = result.benefit;
  resultMessage.textContent = result.message;
  resultNextAction.textContent = result.nextAction;

  resultFitList.innerHTML = "";
  result.fitList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    resultFitList.appendChild(li);
  });

  setupShareButton(result.title);

  showScreen(resultScreen);
}

/**
 * XシェアボタンのURLを設定します。
 */
function setupShareButton(typeName) {
  const shareText = `私は${typeName}でした！ #${CONFIG.shareHashTag}`;
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  shareButton.href = shareUrl;
}

/**
 * 診断を最初からやり直します。
 */
function restartDiagnosis() {
  currentQuestionIndex = 0;
  selectedAnswers = [];
  showScreen(startScreen);
}

/**
 * イベントを登録します。
 */
startButton.addEventListener("click", startDiagnosis);
backButton.addEventListener("click", goBackQuestion);
restartButton.addEventListener("click", restartDiagnosis);