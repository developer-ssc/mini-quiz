import React, { useState, useEffect, useMemo } from 'react';
import { BookOpen, Edit3, CheckCircle2, XCircle, ArrowRight, Home, RotateCcw, Award, ChevronRight } from 'lucide-react';

// === 詞彙庫與解釋 ===
const vocabulary = {
  "大難臨頭": "大災禍降臨身上。",
  "百戰百勝": "形容善於作戰，所向無敵。",
  "幡然改圖": "一下子改變主意。",
  "氣餒": "喪失鬥志，失去勇氣和信心。",
  "敏而好學，不恥下問": "天資聰敏而好學，謙虛地向地位、才學不如自己的人請教而不會認為是羞恥。",
  "知其所以然": "所以，原因或道理。然：這樣。知道事情的原因或道理。",
  "迎刃而解": "竹子劈開口後，下面一段竹子就迎着刀刃裂開。比喻處理事情，解決問題非常順利。",
  "來龍去脈": "本指山脈的走勢和去向。現比喻一件事的前因後果。",
  "勘誤": "勘，校訂。校正錯誤。",
  "躬身下問": "躬身，俯屈身體，以示尊敬。下問，向年紀、學問、地位等比自己低的人請教。",
  "舉一反三": "反，類推。指從一件事情類推而知道很多事情。",
  "得心應手": "得，得到，想到。應，反應，配合。心裏怎麼想，手就能怎麼做。比喻技藝純熟或做事情非常順利。",
  "疑竇釋然": "疑竇，可疑的地方。釋然，消除。可疑的地方消除了，疑惑得以解決。",
  "精理迸露": "精理，精微的道理。迸，向外濺出。露：顯露。精微的道理由內而外顯露出來。",
  "淺嘗輒止": "淺嘗，稍作嘗試。輒，就。意思是稍微嘗試一下就停止了。比喻做事不徹底，不肯深入研究。",
  "名垂千古": "比喻好名聲永遠流傳。",
  "相提並論": "把性質、情況相似的人物或事件放在一起討論或同等看待。",
  "博覽群書": "形容人閱讀廣博，學識豐富。",
  "博古通今": "形容學問淵博，通曉古今。",
  "學富五車": "讀過的書可以裝滿五大車。形容人書讀很多，學識廣博。",
  "旁徵博引": "多方引證，以資徵信。",
  "融會貫通": "形容將各種相關的知識或事物加以融合、貫穿，進而獲得全面通徹的領會。",
  "滿腹經綸": "形容才識豐富，具有處理大事的才能。",
  "手不釋卷": "手裡總是拿著書卷。形容人勤奮好學。",
  "字字珠璣": "珠璣，比喻優美的文章或詞句。字字珠璣形容句子或文章中遣詞用字非常優美。",
  "不學無術": "人未經學習而沒有學問才幹。",
  "胸無點墨": "比喻人毫無學識。",
  "紙上談兵": "比喻不切實際的議論。",
  "食古不化": "學習古代知識卻不能充分理解、應用，如同吃了東西不能消化一樣。比喻一味守舊而不知變通。",
  "閉門造車": "比喻凡事只憑主觀辦事，不問是否切合實際。",
  "斷章取義": "截取別人的詩文或談話中的某一段落為己用，而不顧其原意。",
  "囫圇吞棗": "比喻理解事物籠統含糊，或為學不求甚解。",
  "不求甚解": "讀書著重理解義理，而不過度鑽研字句上的解釋。後形容學習或工作的態度不認真，只求略懂皮毛而不深入理解。",
  "膠柱鼓瑟": "比喻做事拘泥而不知變通。",
  "咬文嚼字": "形容在字句上推敲琢磨。後形容拘泥於文字詮釋而流於見解迂腐、淺陋。",
  "味同嚼蠟": "比喻沒有味道。",
  "人云亦云": "形容沒有獨自的見解，只會盲從跟隨。",
  "讀書破萬卷，下筆如有神": "先後讀熟萬卷書籍，寫起文章，下筆敏捷如有神助。",
  "三日不讀，便覺語言無味，面目可憎": "形容人不努力充實學問，以致孤陋寡聞，令人厭惡。",
  "黑髮不知勤學早，白首方悔讀書遲": "警示珍惜時間，莫待年老才悔恨少讀。",
  "紙上得來終覺淺，絕知此事要躬行": "要真正理解書中的深刻道理，必須親身去實踐，方能學有所成。",
  "盡信書，則不如無書": "讀書不可拘泥於書上所載，一味盲從。"
};

// === 100 題題庫 ===
const rawQuestions = [
  { q: "即使____，他依然保持冷靜，有條不紊地指揮大家安全撤離。", a: "大難臨頭" },
  { q: "當地震發生時，村民們深感____，幸好救援隊及時趕到。", a: "大難臨頭" },
  { q: "那位將軍用兵如神，在戰場上____，令敵軍聞風喪膽。", a: "百戰百勝" },
  { q: "只要球隊做好充分的準備，我們就能在今次的錦標賽中____。", a: "百戰百勝" },
  { q: "經過老師耐心的勸導，他終於____，決定不再沉迷網絡遊戲。", a: "幡然改圖" },
  { q: "意識到原本的計畫存在嚴重漏洞後，經理____，立刻提出了新的方案。", a: "幡然改圖" },
  { q: "雖然這次測驗成績不理想，但你千萬不要____，下次再努力就好。", a: "氣餒" },
  { q: "遇到小小的挫折就____的人，是很難在社會上取得成功的。", a: "氣餒" },
  { q: "他之所以學識淵博，是因為他____，經常虛心地向晚輩請教。", a: "敏而好學，不恥下問" },
  { q: "我們應該秉持____的精神，在學問的道路上不斷充實自己。", a: "敏而好學，不恥下問" },
  { q: "學習科學不僅要記住公式，更要____，才能真正掌握箇中奧秘。", a: "知其所以然" },
  { q: "遇到不懂的問題，一定要追根究底，務必____，不可敷衍了事。", a: "知其所以然" },
  { q: "只要找到這台機器故障的癥結所在，所有的維修困難都會____。", a: "迎刃而解" },
  { q: "有了專家的指導，這個困擾我們多月的技術難題終於____了。", a: "迎刃而解" },
  { q: "警察經過仔細的現場調查，終於弄清了這起爆竊案件的____。", a: "來龍去脈" },
  { q: "你先把整件事情的____說清楚，我們才好幫你出主意。", a: "來龍去脈" },
  { q: "這本書正式出版前，編輯部花了很多時間進行仔細的____工作。", a: "勘誤" },
  { q: "非常感謝讀者指出文章中的錯別字，我們會在下一版中進行____。", a: "勘誤" },
  { q: "總經理為了了解前線員工的辛勞，經常____，親自聆聽基層的意見。", a: "躬身下問" },
  { q: "真正有大學問的人，越懂得____的道理，從不擺出高高在上的架子。", a: "躬身下問" },
  { q: "數學老師希望我們在解題時能夠____，學會靈活運用各項公式。", a: "舉一反三" },
  { q: "這位同學非常聰明，只要教他一個解難方法，他就能____。", a: "舉一反三" },
  { q: "經過十多年的刻苦練習，他彈奏這首高難度鋼琴曲已經____了。", a: "得心應手" },
  { q: "這套全新的繪圖軟件他用起來非常____，大大提高了工作效率。", a: "得心應手" },
  { q: "聽完教授詳細的解釋後，我心中長久以來的____，終於豁然開朗。", a: "疑竇釋然" },
  { q: "經過多方求證，事件的真相大白，大家的____，不再有所懷疑。", a: "疑竇釋然" },
  { q: "這篇文章雖然篇幅短小，但字裡行間____，令人深思其背後的哲理。", a: "精理迸露" },
  { q: "他的演講深入淺出，____，將複雜的科學概念解釋得非常清楚。", a: "精理迸露" },
  { q: "做學問最忌諱____，必須深入鑽研才能在該領域有所成就。", a: "淺嘗輒止" },
  { q: "他對很多事物都感興趣，但總是____，結果沒有一項技能是精通的。", a: "淺嘗輒止" },
  { q: "岳飛精忠報國的偉大英雄事蹟，必將____，世世代代被後人傳頌。", a: "名垂千古" },
  { q: "那些為人類文明做出巨大貢獻的科學家，他們的名字註定將____。", a: "名垂千古" },
  { q: "這兩件藝術作品的價值相差懸殊，根本不能放在一起____。", a: "相提並論" },
  { q: "他的棋藝平平，把他和那位世界級的象棋大師____，實在是個笑話。", a: "相提並論" },
  { q: "他從小就喜歡待在圖書館____，因此積累了非常豐富的歷史知識。", a: "博覽群書" },
  { q: "想要寫出一篇好文章，就必須____，開闊自己的文學視野。", a: "博覽群書" },
  { q: "這位老教授____，對中外歷史瞭如指掌，在學術界享有很高的聲譽。", a: "博古通今" },
  { q: "學習歷史不只是背誦年份，更是為了讓我們____，更好地理解現代社會。", a: "博古通今" },
  { q: "他雖然____，學識廣泛，但為人卻非常謙虛，從不在別人面前炫耀。", a: "學富五車" },
  { q: "只有像他這樣____的學者，才能寫出如此深刻且影響深遠的巨著。", a: "學富五車" },
  { q: "這篇學術論文____，引用了大量中外文獻，論據充分且非常有說服力。", a: "旁徵博引" },
  { q: "辯論比賽上，主辯在台上____，展現了極其深厚的資料搜集功底。", a: "旁徵博引" },
  { q: "學習不能死記硬背，要懂得將各科知識____，才能真正在生活中學以致用。", a: "融會貫通" },
  { q: "經過多年的苦心研究，他終於將中醫與西醫的理論____了。", a: "融會貫通" },
  { q: "他明明____，具備治國之才，卻苦於生不逢時，沒有施展才華的機會。", a: "滿腹經綸" },
  { q: "這位年輕的軍師____，為君主提出了許多極具遠見的治國良策。", a: "滿腹經綸" },
  { q: "他非常熱愛閱讀，無論走到哪裡，手裡總是拿著一本書，可謂____。", a: "手不釋卷" },
  { q: "即使在排隊等巴士的短短幾分鐘空隙，他也____地看著電子書。", a: "手不釋卷" },
  { q: "這首古代詩詞寫得極好，可以說是____，每一個字都用得恰到好處。", a: "字字珠璣" },
  { q: "校長的畢業演講雖然簡短，但____，句句切中學生的要害與未來發展。", a: "字字珠璣" },
  { q: "這個人明明____，什麼都不懂，卻總喜歡在別人面前充當內行人。", a: "不學無術" },
  { q: "我們絕不能做一個____的人，一定要趁年輕時努力充實自己的才幹。", a: "不學無術" },
  { q: "他雖然穿得西裝筆挺，但一開口說話就暴露了自己____的本質。", a: "胸無點墨" },
  { q: "寫作文最怕平時不看書，落筆時____，只能胡亂拼湊一些無意義的字句。", a: "胸無點墨" },
  { q: "沒有實際作戰經驗的軍事理論，終究只是____，無法解決戰場上的危機。", a: "紙上談兵" },
  { q: "這些商業計畫如果不能實際落實執行，就只是一場____罷了。", a: "紙上談兵" },
  { q: "學習傳統文化不能____，要懂得去蕪存菁，配合現代社會的發展。", a: "食古不化" },
  { q: "他總是堅持那些過時且不合理的舊規矩，真是一個____的頑固老人。", a: "食古不化" },
  { q: "搞科學研究絕對不能____，必須多與國際同行交流，了解最新科技動態。", a: "閉門造車" },
  { q: "這項政策完全是官員們____的產物，根本不符合當下社會的實際情況。", a: "閉門造車" },
  { q: "媒體報導新聞人物的發言時，絕對不能____，以免誤導社會大眾。", a: "斷章取義" },
  { q: "你這樣____地理解他的話語，完全扭曲了他原本想表達的善意。", a: "斷章取義" },
  { q: "讀經典文學要細細品味，不能____，否則根本無法體會作者的用心。", a: "囫圇吞棗" },
  { q: "為了應付明天的考試，他只好把整本歷史書____地硬背了下來。", a: "囫圇吞棗" },
  { q: "他平時的學習態度總是____，遇到不懂的地方也懶得去查字典。", a: "不求甚解" },
  { q: "這種只求略懂皮毛、____的學習態度，是無法在公開試取得好成績的。", a: "不求甚解" },
  { q: "處理突發事情要懂得靈活應變，不能____，死守著公司原本的教條。", a: "膠柱鼓瑟" },
  { q: "時代在快速改變，如果我們還是____，不知變通，就一定會被社會淘汰。", a: "膠柱鼓瑟" },
  { q: "這篇文章的作者太喜歡____，過度雕琢字句，反而讓人覺得矯揉造作。", a: "咬文嚼字" },
  { q: "我們現在討論的是大原則方向，你就別在那些無關緊要的細節上____了。", a: "咬文嚼字" },
  { q: "這部電影的劇情老套且毫無驚喜，看起來真是____，令人想睡覺。", a: "味同嚼蠟" },
  { q: "一篇沒有真情實感的文章，讀起來就像____一樣，無法打動讀者。", a: "味同嚼蠟" },
  { q: "我們要培養獨立思考的判斷力，不能____，別人說什麼就信什麼。", a: "人云亦云" },
  { q: "網路上每天都有很多未經證實的謠言，我們千萬不要____，成為傳播者。", a: "人云亦云" },
  { q: "老師常常引用「____」這句名言，鼓勵我們多閱讀課外書以提升寫作能力。", a: "讀書破萬卷，下筆如有神" },
  { q: "他能寫出如此流暢且文采飛揚的文章，正是應驗了「____」這句話的道理。", a: "讀書破萬卷，下筆如有神" },
  { q: "古人云：「____」，可見保持恆常的閱讀習慣對提升個人修養是多麼重要。", a: "三日不讀，便覺語言無味，面目可憎" },
  { q: "為了不讓自己變得「____」，他規定自己每天睡前都會抽出半小時看書。", a: "三日不讀，便覺語言無味，面目可憎" },
  { q: "爺爺常常用「____」來告誡我，年輕時要珍惜光陰，莫待老來才徒傷悲。", a: "黑髮不知勤學早，白首方悔讀書遲" },
  { q: "不要等到老了才感嘆「____」，我們現在就應該抓緊時間，努力充實自己。", a: "黑髮不知勤學早，白首方悔讀書遲" },
  { q: "理論知識固然重要，但「____」，很多道理必須親自實踐才能真正領悟。", a: "紙上得來終覺淺，絕知此事要躬行" },
  { q: "他雖然讀了很多農業書籍，但直到親自下田種地後才深刻體會到「____」。", a: "紙上得來終覺淺，絕知此事要躬行" },
  { q: "閱讀時要有批判性的獨立思維，畢竟「____」，我們不能盲目接受書中的一切。", a: "盡信書，則不如無書" },
  { q: "孟子曾說過：「____」，這提醒我們在吸收知識時，必須保有自己的見解與懷疑精神。", a: "盡信書，則不如無書" },
  // 補充題數以達到 100 題
  { q: "敵軍已經兵臨城下，城內的百姓都有____的恐慌感。", a: "大難臨頭" },
  { q: "憑藉著最先進的科技裝備，這支部隊在多次演習中____。", a: "百戰百勝" },
  { q: "面對接二連三的生意失敗，他終於感到有些____，不想再嘗試了。", a: "氣餒" },
  { q: "只要大家同心協力，互相配合，任何難關都能____。", a: "迎刃而解" },
  { q: "調查記者深入災區，想要徹底了解這起嚴重的工業事故的____。", a: "來龍去脈" },
  { q: "數學老師強調，解題不僅要知道最終答案，更要能____，解決其他同類型題目。", a: "舉一反三" },
  { q: "經過資深師傅的親自指導，他現在操作這台複雜的機器已經____。", a: "得心應手" },
  { q: "歷史上那些捨己為人的民族英雄，他們無私奉獻的精神將會____。", a: "名垂千古" },
  { q: "圖書館是他週末最喜歡去的地方，他渴望在那裡____，吸收各種知識。", a: "博覽群書" },
  { q: "他將中國文學與西方哲學____，創造出了一套獨特的學術見解。", a: "融會貫通" },
  { q: "這個建築計畫看似完美，但在缺乏足夠資金的情況下，無異於____。", a: "紙上談兵" },
  { q: "他看書的速度極快，但往往只是____，根本抓不住故事的重點與細節。", a: "囫圇吞棗" },
  { q: "在批評別人的觀點時，最忌諱的做法就是____，故意扭曲對方的原意。", a: "斷章取義" },
  { q: "面對複雜多變的社會現象，我們應該保持清醒的頭腦，不能____。", a: "人云亦云" },
  { q: "聽他發表那長篇大論又毫無重點的官樣文章，實在令人覺得____。", a: "味同嚼蠟" },
  { q: "這部字典出版多年，累積了不少錯字，出版社決定今年進行一次全面的____。", a: "勘誤" },
  { q: "雖然他是公司的總裁，但遇到不熟悉的電腦問題時，他也會____向年輕的IT員工請教。", a: "不恥下問" }, // 涵蓋在 "敏而好學，不恥下問"
  { q: "他對天文學的熱愛可不是____，而是花了十年時間攻讀了相關的博士學位。", a: "淺嘗輒止" },
  { q: "這兩位作家的寫作風格截然不同，各有千秋，實在很難將他們____。", a: "相提並論" },
  { q: "這本歷史百科全書____了大量的古代文獻，是一本極具參考價值的工具書。", a: "旁徵博引" },
  { q: "王先生雖然只有中學畢業，但憑著後天的努力與____，如今已成為業界的專家。", a: "手不釋卷" },
  { q: "他的發言____，每一句話都深具啟發性，讓在場的聽眾獲益良多。", a: "字字珠璣" },
  { q: "對於這種____的騙子，我們千萬不能相信他所謂的「專業建議」。", a: "不學無術" },
  { q: "他平時不愛看書，寫出來的報告空洞無物，被經理批評為____。", a: "胸無點墨" }
];

// 將 "不恥下問" 修正回原來的完整詞彙以免選項出錯
rawQuestions[96].a = "敏而好學，不恥下問";


// 輔助函數：為每道題目生成 4 個隨機且不重複的選項 (包含正確答案)
const generateOptions = (correctAnswer) => {
  const allKeys = Object.keys(vocabulary);
  const distractors = allKeys.filter(key => key !== correctAnswer);
  // 隨機打亂干擾項
  const shuffledDistractors = distractors.sort(() => 0.5 - Math.random());
  // 選取前 3 個干擾項
  const selectedDistractors = shuffledDistractors.slice(0, 3);
  // 加入正確答案並再次打亂順序
  const finalOptions = [...selectedDistractors, correctAnswer].sort(() => 0.5 - Math.random());
  return finalOptions;
};

// 預先處理題庫，加入選項
const ALL_QUESTIONS = rawQuestions.map(q => ({
  ...q,
  options: generateOptions(q.a)
}));


export default function App() {
  const [mode, setMode] = useState('home'); // 'home', 'learning', 'quiz', 'quiz_result', 'quiz_review'
  
  // Learning Mode State
  const [learnIndex, setLearnIndex] = useState(0);
  const [learnSelectedOpt, setLearnSelectedOpt] = useState(null);

  // Quiz Mode State
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizScore, setQuizScore] = useState(0);

  // === 模式切換邏輯 ===
  const startLearning = () => {
    setLearnIndex(0);
    setLearnSelectedOpt(null);
    setMode('learning');
  };

  const startQuiz = () => {
    // 隨機抽取 10 題
    const shuffled = [...ALL_QUESTIONS].sort(() => 0.5 - Math.random());
    setQuizQuestions(shuffled.slice(0, 10));
    setQuizIndex(0);
    setUserAnswers([]);
    setQuizScore(0);
    setMode('quiz');
  };

  const goHome = () => {
    setMode('home');
  };

  // === 渲染主頁 ===
  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 max-w-2xl w-full">
        <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <BookOpen className="text-blue-600 w-10 h-10" />
        </div>
        <h1 className="text-4xl font-bold text-slate-800 mb-4 tracking-tight">中二成語特訓營</h1>
        <p className="text-slate-500 mb-10 text-lg">專為同學設計的 37 個重點成語與 5 句佳句強化訓練！</p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <button 
            onClick={startLearning}
            className="flex flex-col items-center p-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl text-white shadow-lg hover:shadow-blue-200 hover:-translate-y-1 transition-all group"
          >
            <BookOpen className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-bold mb-2">學習模式</span>
            <span className="text-blue-100 text-sm">100題逐題練習，即時查看解釋</span>
          </button>
          
          <button 
            onClick={startQuiz}
            className="flex flex-col items-center p-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl text-white shadow-lg hover:shadow-emerald-200 hover:-translate-y-1 transition-all group"
          >
            <Edit3 className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-bold mb-2">測驗模式</span>
            <span className="text-emerald-100 text-sm">隨機抽取 10 題，測試你的實力</span>
          </button>
        </div>
      </div>
    </div>
  );

  // === 渲染學習模式 ===
  const renderLearning = () => {
    const currentQ = ALL_QUESTIONS[learnIndex];
    const isAnswered = learnSelectedOpt !== null;
    const isCorrect = learnSelectedOpt === currentQ.a;

    return (
      <div className="max-w-3xl mx-auto w-full animate-in fade-in duration-300">
        <div className="flex justify-between items-center mb-6">
          <button onClick={goHome} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors">
            <Home className="w-5 h-5" /> 返回主頁
          </button>
          <span className="bg-blue-100 text-blue-800 font-semibold px-4 py-1.5 rounded-full text-sm">
            進度：{learnIndex + 1} / {ALL_QUESTIONS.length}
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed mb-8">
              {currentQ.q.split('____').map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="inline-block border-b-2 border-slate-400 w-24 mx-2"></span>
                  )}
                </React.Fragment>
              ))}
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {currentQ.options.map((opt, i) => {
                let btnStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300";
                
                if (isAnswered) {
                  if (opt === currentQ.a) {
                    btnStyle = "bg-green-100 border-green-500 text-green-800 ring-2 ring-green-200 font-bold";
                  } else if (opt === learnSelectedOpt) {
                    btnStyle = "bg-red-100 border-red-500 text-red-800 opacity-70";
                  } else {
                    btnStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
                  }
                }

                return (
                  <button
                    key={i}
                    disabled={isAnswered}
                    onClick={() => setLearnSelectedOpt(opt)}
                    className={`p-4 rounded-xl border-2 text-lg text-left transition-all ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 答案反饋區塊 */}
          {isAnswered && (
            <div className={`p-6 md:p-8 border-t ${isCorrect ? 'bg-green-50' : 'bg-red-50'} animate-in slide-in-from-bottom-4 duration-300`}>
              <div className="flex items-start gap-4">
                {isCorrect ? (
                  <CheckCircle2 className="w-8 h-8 text-green-600 shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-8 h-8 text-red-500 shrink-0 mt-1" />
                )}
                <div className="flex-1">
                  <h3 className={`text-xl font-bold mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                    {isCorrect ? '答對了！' : '答錯了！'}
                  </h3>
                  <div className="bg-white rounded-lg p-4 shadow-sm mb-6 border border-slate-100">
                    <p className="text-lg font-bold text-slate-800 mb-1">【{currentQ.a}】</p>
                    <p className="text-slate-600">{vocabulary[currentQ.a]}</p>
                  </div>
                  
                  {learnIndex < ALL_QUESTIONS.length - 1 ? (
                    <button
                      onClick={() => {
                        setLearnIndex(prev => prev + 1);
                        setLearnSelectedOpt(null);
                      }}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 text-white px-8 py-3 rounded-xl hover:bg-slate-700 transition-colors"
                    >
                      下一題 <ArrowRight className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      onClick={goHome}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      完成學習，返回主頁 <Home className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // === 渲染測驗模式 ===
  const renderQuiz = () => {
    const currentQ = quizQuestions[quizIndex];

    const handleQuizAnswer = (opt) => {
      const isCorrect = opt === currentQ.a;
      if (isCorrect) setQuizScore(prev => prev + 1);
      
      const newAnswers = [...userAnswers, opt];
      setUserAnswers(newAnswers);

      if (quizIndex < 9) {
        setQuizIndex(prev => prev + 1);
      } else {
        setMode('quiz_result');
      }
    };

    return (
      <div className="max-w-3xl mx-auto w-full animate-in fade-in duration-300">
        <div className="flex justify-between items-center mb-6">
          <button onClick={goHome} className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors">
            <Home className="w-5 h-5" /> 放棄測驗
          </button>
          <div className="flex items-center gap-3">
             <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${((quizIndex) / 10) * 100}%` }}></div>
             </div>
             <span className="text-emerald-700 font-bold w-12 text-right">
               {quizIndex + 1} / 10
             </span>
          </div>
        </div>

        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-slate-100">
          <h2 className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed mb-10">
            {currentQ.q.split('____').map((part, i, arr) => (
              <React.Fragment key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className="inline-block border-b-2 border-slate-400 w-24 mx-2"></span>
                )}
              </React.Fragment>
            ))}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {currentQ.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleQuizAnswer(opt)}
                className="p-5 rounded-xl border-2 bg-slate-50 border-slate-200 text-slate-700 text-lg text-left hover:bg-emerald-50 hover:border-emerald-400 hover:text-emerald-800 transition-all group"
              >
                <div className="flex justify-between items-center">
                   <span>{opt}</span>
                   <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // === 渲染測驗結果 ===
  const renderQuizResult = () => {
    let message = "";
    let colorClass = "";
    if (quizScore >= 8) {
      message = "太棒了！你的成語功底非常深厚！";
      colorClass = "text-emerald-600";
    } else if (quizScore >= 5) {
      message = "表現不錯，但還有進步空間哦！";
      colorClass = "text-yellow-600";
    } else {
      message = "別灰心，多用「學習模式」溫習吧！";
      colorClass = "text-red-500";
    }

    return (
      <div className="max-w-2xl mx-auto w-full text-center animate-in zoom-in duration-500">
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
          <Award className={`w-24 h-24 mx-auto mb-6 ${colorClass}`} />
          <h2 className="text-3xl font-bold text-slate-800 mb-2">測驗完成</h2>
          <p className="text-slate-500 mb-8">{message}</p>
          
          <div className="text-8xl font-black mb-10 text-slate-800">
            {quizScore}<span className="text-4xl text-slate-400">/10</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setMode('quiz_review')}
              className="flex items-center justify-center gap-2 bg-slate-800 text-white px-8 py-4 rounded-xl hover:bg-slate-700 transition-colors font-semibold"
            >
              <BookOpen className="w-5 h-5" /> 查看答案與解釋
            </button>
            <button
              onClick={startQuiz}
              className="flex items-center justify-center gap-2 bg-emerald-500 text-white px-8 py-4 rounded-xl hover:bg-emerald-600 transition-colors font-semibold"
            >
              <RotateCcw className="w-5 h-5" /> 再測一次
            </button>
            <button
              onClick={goHome}
              className="flex items-center justify-center gap-2 bg-slate-100 text-slate-600 px-8 py-4 rounded-xl hover:bg-slate-200 transition-colors font-semibold"
            >
               返回主頁
            </button>
          </div>
        </div>
      </div>
    );
  };

  // === 渲染測驗回顧 ===
  const renderQuizReview = () => (
    <div className="max-w-4xl mx-auto w-full pb-12 animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm border border-slate-100 sticky top-4 z-10">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
           <BookOpen className="text-blue-500" /> 測驗回顧 (得分: {quizScore}/10)
        </h2>
        <button onClick={goHome} className="bg-slate-100 text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors font-medium">
          返回主頁
        </button>
      </div>

      <div className="space-y-6">
        {quizQuestions.map((q, index) => {
          const uAns = userAnswers[index];
          const isCorrect = uAns === q.a;

          return (
            <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className={`p-4 md:p-6 border-b ${isCorrect ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'} flex items-start gap-4`}>
                 <div className="mt-1">
                   {isCorrect ? <CheckCircle2 className="text-green-600 w-6 h-6" /> : <XCircle className="text-red-500 w-6 h-6" />}
                 </div>
                 <div>
                    <p className="text-lg text-slate-800 font-medium mb-3">
                      {index + 1}. {q.q.replace('____', `【${q.a}】`)}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                       <span className="bg-white px-3 py-1 rounded-md border shadow-sm text-slate-500">你的答案：<span className={isCorrect ? 'text-green-700 font-bold' : 'text-red-600 font-bold line-through'}>{uAns}</span></span>
                       {!isCorrect && <span className="bg-white px-3 py-1 rounded-md border shadow-sm text-slate-500">正確答案：<span className="text-green-700 font-bold">{q.a}</span></span>}
                    </div>
                 </div>
              </div>
              <div className="p-4 md:p-6 bg-slate-50">
                 <p className="font-bold text-slate-700 mb-1">📖 詞語解釋：</p>
                 <p className="text-slate-600">{vocabulary[q.a]}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 text-center">
         <button
            onClick={goHome}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-10 py-4 rounded-xl hover:bg-blue-700 transition-colors font-bold text-lg shadow-lg hover:shadow-blue-300"
          >
            <Home className="w-6 h-6" /> 完成回顧，返回主頁
          </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-4 md:p-8">
      {mode === 'home' && renderHome()}
      {mode === 'learning' && renderLearning()}
      {mode === 'quiz' && renderQuiz()}
      {mode === 'quiz_result' && renderQuizResult()}
      {mode === 'quiz_review' && renderQuizReview()}
    </div>
  );
}
