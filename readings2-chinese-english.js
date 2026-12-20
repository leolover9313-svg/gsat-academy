// 致知學堂・國文與英文課文選讀（擴充篇）
// 國文：詩詞曲為公版原文＋自寫賞析；現代文學與教學型選文皆為原創。
// 英文：全部原創短文，guide 以中文解析該章重點。
const readings2Chinese=[
{
t:'形近字陷阱：辨字形、定字音、看語境',
ch:'字音字形與詞彙',
tag:'字音字形・詞彙判讀',
src:'原創教學選文',
mins:7,
body:`<p>考試前一天，小安把筆記攤在桌上，愈看愈慌：「辨、辯、瓣、辦」長得幾乎一樣，「汨」到底唸ㄇㄧˋ還是ㄍㄨˇ？他索性把每個字都背十遍，卻發現隔天還是混在一起。問題不在背得不夠多，而在沒有找到分辨的方法。</p><p>第一把鑰匙是<strong>拆偏旁，看字義</strong>。漢字多數是形聲字，形旁提示意義範圍：「辨」從刀，講分辨、辨別；「辯」從言，講辯論、爭辯；「瓣」從瓜，講花瓣、豆瓣；「辦」從力，講辦理、辦事。寫「分辨是非」要用刀旁的辨，寫「辯論比賽」要用言旁的辯，偏旁對了，字就對了一半。再看「暇、瑕、遐」：日旁的暇指空閒時間，如「無暇顧及」；玉旁的瑕指玉的斑點，引申為缺點，如「瑕疵」；辶旁的遐指遠，如「遐想」「聞名遐邇」。</p><p>第二把鑰匙是<strong>一字多音，看詞語</strong>。同一個字在不同詞裡讀音不同，不能只背單字。「汨羅江」的汨唸ㄇㄧˋ，是專有名詞；「汨汨」形容水流聲，唸ㄍㄨˇ。「脈」單用唸ㄇㄞˋ，如「脈搏」；「脈脈」形容含情凝視的樣子，唸ㄇㄛˋㄇㄛˋ。「剽」在「剽悍」唸ㄆㄧㄠˋ，在「剽竊」也唸ㄆㄧㄠˋ，兩者相同，反而要小心別被「漂」字帶偏唸成ㄆㄧㄠ。</p><p>第三把鑰匙是<strong>成語詞義，看語境與褒貶</strong>。「差強人意」是大致令人滿意，不是「很差」；「首當其衝」是最先受到衝擊，不是「衝在最前面」；「萬人空巷」是家家戶戶都出來、巷子空了，形容盛況，不是沒人來；「不刊之論」是不可更改的言論，「刊」是削除，不是刊登。遇到成語，先想它的本義，再看句子是褒是貶、主詞是誰，往往就能刪去誤用的選項。</p><p>小安把筆記改成三欄：偏旁、詞語、例句。隔天再看「辨」與「辯」，他先想刀與言，再想句子要分辨還是爭辯，答案自己就浮出來了。字音字形與詞彙考的不是死背，而是<strong>用結構與語境判讀</strong>。</p>`,
guide:`<p><strong>導讀：</strong>本篇用考前情境帶出三種判讀方法：拆偏旁辨形近字、依詞語定多音字、依語境與褒貶判成語誤用。學測字音字形題常把形近、音近字放進同一句，逐字硬背容易混淆；先看形旁提示的意義範圍，再確認詞語搭配，正確率會明顯提升。</p><p><strong>例題走讀：</strong>「這篇文章見解精闢，可謂＿＿之論。」若選項有「不刊」「不堪」，先想本義：不刊之論指不可更改的精當言論，褒義；不堪則是忍受不了，與語境不合，故選「不刊」。</p>`,
points:['形聲字形旁提示字義：辨／辯／瓣／辦','一字多音依詞語判斷：汨、脈','成語本義與褒貶：差強人意、首當其衝','用語境刪去誤用選項的判讀步驟'],
quiz:{q:'「他工作忙碌，無＿參加聚會」應填「暇」「瑕」還是「遐」？為什麼？',a:'參考答案：填「暇」。暇從日，指空閒時間，「無暇」是沒有空閒；瑕從玉，指缺點、瑕疵；遐從辶，指遠，如遐想。三者形近，可用偏旁分辨。'}
},
{
t:'讀懂文言文的三把鑰匙：詞義、句式、省略',
ch:'文言文閱讀基礎',
tag:'文言基礎・判讀方法',
src:'原創教學選文（例句為公版經典短句）',
mins:8,
body:`<p>許多人一看到文言文就先投降，其實文言文不是另一種語言，而是被壓縮過的中文。讀不懂，通常卡在三個地方：詞義變了、句式倒了、主詞省了。掌握這三把鑰匙，多數短文都能自己拆開。</p><p>第一把鑰匙是<strong>古今異義與通假字</strong>。〈桃花源記〉「率妻子邑人來此絕境」的「妻子」是妻子與兒女，不是只有配偶；「阡陌交通」的「交通」是交錯相通，不是車輛往來；「再」在古文常指第二次，如「再而衰」，不是又一次。通假字則是借用音同或音近的字：「學而時習之，不亦說乎」的「說」通「悅」，是喜悅；「誨女知之乎」的「女」通「汝」，是你。遇到講不通的字，先想：它是不是古義？是不是通假？</p><p>第二把鑰匙是<strong>特殊句式</strong>。判斷句常用「……者，……也」，如「師者，所以傳道受業解惑也」。被動句常用「為……所……」，如「為人所笑」是被人取笑。倒裝句把賓語提前，常見「何……之有」，如「何陋之有」就是「有何陋」，有什麼簡陋的呢。還有詞類活用：「春風又綠江南岸」的「綠」本是形容詞，這裡作動詞用，指吹綠；名詞作動詞、形容詞作名詞都很常見，判斷標準是它在句中的位置與功能。</p><p>第三把鑰匙是<strong>省略與代詞</strong>。文言文常省略主詞或賓詞，靠上下文補回來。代詞「之」可指人、事、物，也可作助詞「的」；「其」常指他的、那個；「而」可表並列、轉折或修飾。讀的時候不妨在心裡把句子還原成白話：誰做了什麼？對誰做？結果如何？</p><p>練習時先斷句、再抓主詞與動詞、最後處理虛詞。文言文閱讀考的不是背注釋，而是<strong>還原句子結構</strong>的能力；結構通了，文意自然通。</p>`,
guide:`<p><strong>導讀：</strong>本篇整理文言文閱讀的三大卡點：古今異義與通假字、判斷／被動／倒裝等特殊句式、省略與代詞判讀。學測文言文多為未見過的短文，靠背誦注釋無法應付，必須用結構還原文意。</p><p><strong>例題走讀：</strong>「何陋之有」先認出「何……之有」倒裝，還原為「有何陋」，再譯為「有什麼簡陋的呢」，語氣是反問，表達作者不以簡陋為意。</p>`,
points:['古今異義：妻子、交通、再','通假字判讀：說通悅、女通汝','判斷句、被動句、倒裝句辨識','詞類活用與省略成分還原'],
quiz:{q:'「率妻子邑人來此絕境」中的「妻子」與「交通」一詞的古義各是什麼？',a:'參考答案：「妻子」指妻子與兒女，涵蓋家人，不只是配偶；〈桃花源記〉「阡陌交通」的「交通」指田間小路交錯相通，不是現代的車輛運輸。兩者都是古今異義，須依上下文判斷。'}
},
{
t:'詩詞曲三境：山居、水調、天淨沙',
ch:'詩詞曲鑑賞',
tag:'唐詩・宋詞・元曲',
src:'公版原文＋自寫賞析（唐・王維、宋・蘇軾、元・馬致遠）',
mins:9,
body:`<p><strong>王維〈山居秋暝〉（唐詩）</strong></p><p>空山新雨後，天氣晚來秋。明月松間照，清泉石上流。竹喧歸浣女，蓮動下漁舟。隨意春芳歇，王孫自可留。</p><p>賞析：首聯點出雨後秋山，清新空靈；頷聯以明月、清泉寫靜景，光影與水聲交錯；頸聯竹林喧笑、蓮葉搖動，浣女與漁舟未見其人先聞其聲，動靜相襯。尾聯「隨意春芳歇，王孫自可留」反用招隱之意：春花雖謝，秋山自有可留之處。全詩意象清雅、畫面感強，正是王維「詩中有畫」的代表。</p><p><strong>蘇軾〈水調歌頭・明月幾時有〉（宋詞，節錄）</strong></p><p>明月幾時有？把酒問青天。不知天上宮闕，今夕是何年。我欲乘風歸去，又恐瓊樓玉宇，高處不勝寒。起舞弄清影，何似在人間。……人有悲歡離合，月有陰晴圓缺，此事古難全。但願人長久，千里共嬋娟。</p><p>賞析：上片由問月而想像天上，又因「高處不勝寒」回到人間，寫出入世與出世的拉扯；下片以月之圓缺對照人之離合，把個人思念提升為對人生不完美的體認，最後以「但願人長久」作結，豁達溫暖。詞中月亮既是景物，也是情感的寄託。</p><p><strong>馬致遠〈天淨沙・秋思〉（元曲小令）</strong></p><p>枯藤老樹昏鴉，小橋流水人家，古道西風瘦馬。夕陽西下，斷腸人在天涯。</p><p>賞析：前三句全是名詞意象並列：枯藤、老樹、昏鴉寫荒涼，小橋、流水、人家寫溫暖，古道、西風、瘦馬寫旅途。沒有動詞，卻畫面流動；最後「斷腸人在天涯」點出遊子之悲，前面所有景物頓時都染上愁緒。此曲以少勝多，是意象經營的極致示範。</p><p>三篇對照可見：詩重格律與意境，詞重抒情與轉折，曲語近白話、意象密集。鑑賞時先抓意象，再看情感如何由景而生。</p>`,
guide:`<p><strong>導讀：</strong>本篇並讀唐詩、宋詞、元曲各一篇，比較三種文體的寫法：王維以動靜對照寫山居之靜，蘇軾以月亮寄託離合之思，馬致遠以名詞意象並列寫羈旅之悲。學測詩詞曲題常問意象、情感與手法，判讀順序是先找景物意象，再推作者情感，最後確認修辭與結構。</p><p><strong>賞析重點：</strong>「竹喧歸浣女」未見人先聞聲；「高處不勝寒」寫出世與入世的拉扯；〈天淨沙〉前三句無動詞卻畫面鮮明。</p>`,
points:['意象與情感的對應判讀','動靜對照：竹喧、蓮動','借月抒情與豁達人生觀','元曲意象並列、以景結情'],
quiz:{q:'〈天淨沙・秋思〉前三句幾乎全是名詞，為什麼讀起來仍有畫面與情感？',a:'參考答案：枯藤、老樹、昏鴉、小橋、流水、人家、古道、西風、瘦馬等意象並列，讀者會自動在腦中組合成秋日黃昏的旅途畫面；荒涼與溫暖意象對照，再由末句「斷腸人在天涯」點出遊子之悲，使所有景物都帶上愁緒，這是以景寫情、意象經營的效果。'}
},
{
t:'雨停以後（原創短文）',
ch:'現代文學閱讀',
tag:'現代散文・原創選文',
src:'原創選文（本篇為原創作品，非現代作家作品）',
mins:7,
body:`<p>巷口的修傘攤，是在雨季開始的第三天出現的。一張摺疊桌、一把撐開的黑傘當招牌，桌上整齊排著傘骨、傘布和細小的螺絲。攤主是位頭髮花白的阿伯，戴著老花眼鏡，動作慢得像在替時間上油。</p><p>我第一次去，是因為傘在捷運站口開了花。阿伯接過傘，翻來覆去看了半天，說：「骨斷一根，布還好。修，八十。」我愣了一下，現在一把新傘在便利商店也不過一百多。他像是看穿我的遲疑，補了一句：「不修也行，丟掉最快。」</p><p>我把傘留下了。等的時候，看他修一把粉紅色的兒童傘，傘面印著褪色的卡通圖案。他把鬆脫的傘尖慢慢旋緊，又拿布擦了擦傘柄，動作輕得不像在修東西，倒像在安撫誰。旁邊的媽媽說，這把傘是女兒幼稚園時用的，女兒都上國中了，捨不得丟。阿伯點點頭：「東西用久了，就有感情。感情最難修，也最值得修。」</p><p>我的傘修好了，開合順暢，傘骨接縫處纏著細細的銅線，像一道小小的疤。阿伯收下八十元，找錢時又叮嚀：「下雨天傘不要硬撐，逆風就收起來，淋一下不會怎樣，硬撐才會斷。」</p><p>有一次在公車站，旁邊的學生看著我傘骨上的銅線，好奇地問傘是不是壞過。我點點頭，說修好了。他笑了笑，撐開自己嶄新的傘，傘面亮得發光。雨聲打在兩把傘上，一把新、一把舊，聲音卻一樣溫柔。那一刻我忽然明白，修過的東西並不比新的差，它只是多了一段故事，而故事正是它最耐用的部分。</p><p>那年雨季特別長，我的傘再也沒壞過。後來雨停了，巷口的攤子也收了，只剩牆邊一圈淡淡的水痕。每次經過，我都會想起那句話。有些東西壞了，不必急著丟掉；有些關係也是。慢慢修，總會好的——至少，值得試一試。</p>`,
guide:`<p><strong>導讀（原創選文賞析）：</strong>本篇為原創短文，以修傘攤為場景，寫「修」與「丟」的對照。表面寫修傘，實際寫人對待物品與關係的態度：便利商店的新傘代表快速取代，阿伯的慢工代表珍惜與修復。兒童傘一段是情感轉折，讓主角從計較價格，轉為理解「感情最難修，也最值得修」。</p><p><strong>寫作手法：</strong>以小見大、借物抒情；「像一道小小的疤」把修補痕跡寫成記憶；結尾由傘推及關係，收束主題。閱讀現代文學時，先抓核心意象（傘），再看意象如何承載情感與主旨。</p>`,
points:['核心意象：傘與修復的象徵','對照手法：買新與修理、快與慢','借物抒情、以小見大','結尾由物及人的主題收束'],
quiz:{q:'文中阿伯說「逆風就收起來，淋一下不會怎樣，硬撐才會斷」，除了修傘技巧，還有什麼含意？',a:'參考答案：表面是使用傘的方法，深層呼應全文主題：面對困境或關係的摩擦時，硬撐對抗容易造成更大的損壞，適時退讓、放下堅持，反而能保存彼此。這句話把修傘經驗提升為處世智慧。'}
},
{
t:'圖表判讀：通勤方式的變化（示意數據）',
ch:'跨領域文本與圖表閱讀',
tag:'圖表判讀・資料推論',
src:'原創教學選文（數據為示意，非真實統計）',
mins:8,
body:`<p>跨領域閱讀常給一張圖表，要你判斷哪個敘述正確。圖表不會說謊，但人會誤讀。判讀前先做三件事：看標題與單位、看比較對象、看時間或類別。以下是一組<strong>示意數據</strong>（為教學虛構，非真實統計）：某校學生主要通勤方式占比（%）。</p><div class="formula">示意數據：公車 2022年42% → 2023年38% → 2024年35%；自行車 18% → 22% → 26%；步行 25% → 24% → 23%；家長接送 15% → 16% → 16%。（各年合計100%）</div><p>第一步，<strong>讀趨勢</strong>：公車占比逐年下降，自行車逐年上升，步行微幅下降，家長接送大致持平。第二步，<strong>讀比較</strong>：2024年占比最高仍是公車（35%），其次是自行車（26%）；自行車雖成長最快，卻還不是最多人使用的方式。選項若寫「2024年多數學生騎自行車上學」，就是錯誤——26%不是多數，「成長最快」不等於「人數最多」。</p><p>第三步，<strong>小心推論的邊界</strong>。圖表只給占比，沒有給學生總人數，所以不能推論「搭公車的人數減少了多少人」；占比下降也可能是總人數增加造成的。同樣地，自行車占比上升與公車占比下降同時發生，不代表「學生改騎自行車是因為公車班次減少」——圖表沒有提供原因，相關不等於因果。跨領域文本若同時給文字說明，要把文字證據與圖表數字對照，不能只憑印象。</p><p>最後檢查選項的用詞強度：「全部」「一定」「主因」這類絕對語氣，若圖表沒有支持，通常就是陷阱。圖表判讀的原則是：<strong>只說數據能說的話</strong>，不多推一步，也不少讀一格。</p>`,
guide:`<p><strong>導讀：</strong>本篇以示意數據示範圖表判讀三步驟：讀趨勢、讀比較、守推論邊界。學測跨領域題常把自然、社會議題與圖表結合，陷阱多在「成長最快＝最多」「占比變化＝人數變化」「相關＝因果」三處。</p><p><strong>例題走讀：</strong>「2024年騎自行車的學生比搭公車的多」——查表自行車26%、公車35%，敘述錯誤；「自行車占比三年間上升8個百分點」——26－18＝8，敘述正確。</p>`,
points:['先看標題、單位與比較對象','趨勢與比較分開判讀','占比不等於人數、相關不等於因果','絕對語氣選項的陷阱辨識'],
quiz:{q:'根據示意數據，「自行車已成為該校學生最主要的通勤方式」是否正確？為什麼？',a:'參考答案：不正確。2024年自行車占比26%，雖逐年上升、成長最快，但仍低於公車的35%，最主要的通勤方式仍是公車。成長速度與占比高低是兩回事。'}
},
{
t:'國學常識與應用文：稱謂、題辭與書信格式',
ch:'國學常識與應用文',
tag:'國學常識・應用文格式',
src:'原創教學選文',
mins:8,
body:`<p>小庭要寫一封感謝信給指導老師，卻卡在第一行：該稱老師什麼？結尾要寫什麼？國學常識與應用文考的，正是這些日常禮儀背後的規矩。掌握稱謂、題辭、書信格式三件事，就能應付多數題目。</p><p>先說<strong>稱謂的謙敬</strong>。對別人用敬稱，對自己用謙稱：稱對方的父親為「令尊」、母親為「令堂」、兒子為「令郎」、女兒為「令嬡」；稱自己的父親為「家父」、母親為「家母」、兒子為「小犬」或「犬子」。「令」與「家」的分別，就是敬人謙己。年齡稱謂也要分清：「弱冠」指男子二十歲，「而立」三十歲，「不惑」四十歲，「知命」五十歲，「花甲」六十歲，「古稀」七十歲。</p><p>再說<strong>題辭</strong>，要依場合選用：婚嫁用「珠聯璧合」「百年好合」；祝壽用「福如東海」「壽比南山」；開業用「鴻圖大展」「生意興隆」；畢業用「鵬程萬里」「前程似錦」；喬遷用「喬遷之喜」「美輪美奐」——注意「美輪美奐」專指建築宏偉美麗，不能用來形容人。題辭選錯場合，是應用文最常見的失禮。</p><p>最後是<strong>書信格式</strong>。信封上收信人姓名下加「啟」或「收」，對長輩用「敬啟」；信內開頭用提稱語：對父母用「膝下」，對師長用「函丈」或「道席」，對朋友用「大鑒」。正文後用結尾敬詞，如「敬頌時祺」「順頌教安」（對老師），署名時自稱「學生」或「晚」，再寫日期。現代電子郵件雖簡化格式，敬謙分寸仍在：主旨清楚、稱謂得體、結尾致謝，就是好的應用文。</p><p>小庭最後寫下「老師道席：……順頌教安，學生小庭敬上」。禮儀不是繁文縟節，而是把尊重寫進文字裡。</p>`,
guide:`<p><strong>導讀：</strong>本篇整理國學常識與應用文三大考點：謙敬稱謂（令／家）、年齡代稱（弱冠、而立、不惑、知命、花甲、古稀）、題辭依場合選用、書信的提稱語與結尾敬詞。學測此類題多以情境入題，如寫邀請函、送匾額、寄信給長輩，判讀關鍵是對象身分與場合。</p><p><strong>例題走讀：</strong>祝賀朋友新居落成，題辭選「喬遷之喜」；若選「鴻圖大展」是開業用語，場合不合。</p>`,
points:['謙敬稱謂：令尊／家父、令嬡／小女','年齡代稱：弱冠、而立、不惑、知命、花甲、古稀','題辭依場合選用：婚嫁、祝壽、開業、喬遷','書信提稱語與結尾敬詞：膝下、函丈、順頌教安'],
quiz:{q:'寫信給老師，開頭提稱語與結尾敬詞各可用什麼？',a:'參考答案：提稱語可用「函丈」或「道席」；結尾敬詞可用「順頌教安」或「敬頌時祺」，署名自稱「學生」。對父母則用「膝下」，對朋友用「大鑒」，須依對象身分選用。'}
},
{
t:'國寫攻略：審題、立場與論據的安排',
ch:'國寫攻略',
tag:'國寫・知性與情意寫作',
src:'原創教學選文',
mins:9,
body:`<p>國寫拿到題目，最怕的不是沒想法，而是寫到一半發現離題。國寫分知性與情意兩大類：知性題要分析、論證，情意題要抒發、描寫；兩者共通的第一步，都是<strong>審題</strong>。</p><p>審題要圈出關鍵詞與限制條件。例如題目「快與慢的抉擇」，關鍵詞是「快」「慢」與「抉擇」——文章不能只歌頌慢活，也不能只談效率，必須寫出兩者之間的取捨與你的判斷。再如情意題「那一次，我選擇了……」，省略號要自己填具體事件，且重點在「選擇」的心路歷程，不是事件流水帳。</p><p>第二步是<strong>定立場、排論據</strong>。知性題先用一句話寫出主張，如「快與慢不是對立，而是依情境調節的智慧」。接著安排兩到三個論據，層次由個人到社會：個人經驗（趕報告求快、陪家人求慢）、社會現象（外送求快、慢食運動求慢）、價值反思（快慢的背後是我們如何看待時間）。論據要有具體例子，不要只喊口號；例子之後要有一句分析，說明它如何支持主張。</p><p>第三步是<strong>結構與收束</strong>。開頭用情境或提問切入，不要抄題目；中段每段一個重點，段首有主題句；結尾回到主張，給出更深一層的體會。情意題則重在細節描寫：用一個畫面、一段對話、一種感官感受，勝過十句「我很感動」。素材不必驚天動地，真實而具體最動人。</p><p>寫完留三分鐘檢查：有沒有回應題目的關鍵詞？立場前後一致嗎？例子與主張扣得上嗎？平時練習時，不妨替每個常見主題準備一組自己的素材：一次失敗、一個人物、一種觀察，並練習把同一素材用在不同題目上。素材在精不在多，能靈活轉化、扣緊題旨的，才是考場上真正派得上用場的。國寫考的不是文采競賽，而是<strong>把想法說清楚、說完整</strong>的能力。</p>`,
guide:`<p><strong>導讀：</strong>本篇整理國寫三步驟：審題圈關鍵詞與限制、定立場並安排由個人到社會的論據、開頭切入與結尾收束。知性題重分析論證，情意題重細節描寫；兩者都忌離題、流水帳與口號式結尾。</p><p><strong>例題走讀：</strong>題目「快與慢的抉擇」若只寫慢活好處，未處理「抉擇」，即屬偏題；先寫主張「依情境調節」，再以個人、社會、價值三層論據支撐，結構即完整。</p>`,
points:['審題圈關鍵詞與限制條件','知性題主張句與論據層次安排','情意題以細節描寫代替流水帳','開頭切入、結尾回扣主張'],
quiz:{q:'情意題「那一次，我選擇了……」寫作時最容易犯的錯誤是什麼？應如何避免？',a:'參考答案：最容易寫成事件流水帳，只交代經過、忽略選擇時的心路歷程。應聚焦於抉擇當下的猶豫、考量與事後體會，用具體畫面、對話與感官細節呈現情感，並在結尾點出這次選擇帶來的成長。'}
}
];
const readings2English=[
{
t:'The Museum of Words',
ch:'核心字彙與字根字首',
tag:'字根字首・spect / port',
src:'原創英文選文',
mins:7,
body:`<p>Last Saturday, our class visited a special museum where every exhibit was built around a single word root. The first room introduced <strong>spect</strong>, which means “to look.” A spectator watched a short film, while we were invited to inspect old photographs with a magnifying glass. Our guide asked us to respect the objects and not touch them, and she explained that a spectacle is something surprising to look at.</p><p>In the second room, the root was <strong>port</strong>, meaning “to carry.” A portable machine could import pictures from a camera and export them to a printer. Workers used to transport heavy boxes on carts, but now a small robot supports the weight and reports its location to a computer. Each example showed how one root can grow into a family of words.</p><p>Before we left, the guide gave us a challenge. “When you meet a new word,” she said, “do not panic. Look for a root you know, guess the meaning from the sentence, and then check a dictionary.” I tried her method on the word <em>prospect</em> in a poster. Because <em>pro-</em> can mean “forward” and <em>spect</em> means “look,” I guessed it meant looking forward to a future possibility. I was right, and the word suddenly felt like an old friend.</p>`,
guide:`<p><strong>中文大意：</strong>班級參觀一座以字根為主題的博物館。spect 意為「看」，衍生 spectator（觀眾）、inspect（檢查）、respect（尊敬）、spectacle（奇觀）、prospect（前景）；port 意為「攜帶」，衍生 portable（可攜式的）、import（輸入／進口）、export（輸出／出口）、transport（運送）、support（支持）、report（報告）。導覽員教大家遇生字先找字根、依上下文猜義、再查字典。</p><p><strong>該章重點解析：</strong>字首 pro- 表「向前」，prospect 即向前看的可能性；in- 表「向內」，inspect 是向內仔細看；re- 表「回、再」，respect 原意是回頭看、重視，report 是帶回消息。掌握字根字首，能成串記憶單字，克漏字與閱讀測驗遇到生字也能推測。</p>`,
points:['字根 spect（看）的單字家族','字根 port（攜帶）的單字家族','字首 pro- / in- / re- 的意義','生字推測：字根＋上下文'],
quiz:{q:'How did the writer guess the meaning of “prospect”?',a:'Answer: The writer combined pro- (forward) with spect (to look) and guessed it meant looking forward to a future possibility. 中文說明：用字首 pro-（向前）加字根 spect（看）推測詞義，再對照上下文確認。'}
},
{
t:'The Garden Club Diary',
ch:'文法核心一：時態與主詞動詞一致',
tag:'時態・主詞動詞一致',
src:'原創英文選文',
mins:8,
body:`<p>Our school garden club meets every Friday, and each member takes care of one small plot. Everyone is responsible for watering, but nobody likes pulling weeds in the heat. The number of students in the club is twenty-four this year, and a number of them are new members who have never grown vegetables before.</p><p>Last spring, we planted tomatoes while the science teacher was explaining how roots absorb water. By the time the first flowers appeared, we had already built a fence to keep rabbits away. Since March, the plants have been growing quickly, and we have harvested three baskets of cucumbers. Right now, Mei is tying the tomato stems to bamboo sticks, and Kevin is checking whether the soil is dry.</p><p>Tomorrow, we will sell our vegetables at the school fair. We are going to use the money to buy seeds for winter. Neither the rain nor the strong wind has stopped us this year, and either the principal or the parents come to help every month. If the weather stays fine, our garden will probably produce even more next season. Growing food takes patience, but watching a seed become a meal makes every Friday worth waiting for.</p>`,
guide:`<p><strong>中文大意：</strong>學校園藝社每週五聚會，每位成員照顧一小塊地。今年社員二十四人，許多是新手。去年春天他們種番茄、築籬笆防兔子；自三月以來植物快速生長，已收成三籃小黃瓜。明天將在校慶義賣，用收入買冬季種子。風雨都沒阻止他們，園藝需要耐心，但看種子變成食物很值得。</p><p><strong>該章重點解析（時態實例）：</strong>現在簡單式 meets / takes care of；過去簡單式 planted；過去進行式 was explaining；過去完成式 had already built（早於花開）；現在完成式 have harvested；現在完成進行式 have been growing since March；現在進行式 is tying；未來式 will sell / are going to use。</p><p><strong>主詞動詞一致實例：</strong>Everyone is、nobody likes（不定代名詞視為單數）；The number of students is（the number 單數）對比 a number of them are（許多）；Neither the rain nor the strong wind has stopped（就近原則，wind 單數）；either the principal or the parents come（就近原則，parents 複數）。</p>`,
points:['八種時態在同一篇中的辨識','since + 現在完成進行式','the number of 與 a number of 的差別','neither...nor / either...or 就近原則'],
quiz:{q:'Why does the passage say “The number of students ... is twenty-four” but “a number of them are new members”?',a:'Answer: “The number of” refers to the number itself, so it takes a singular verb (is); “a number of” means “many,” so it takes a plural verb (are). 中文說明：the number of 指數字本身用單數動詞，a number of 表許多用複數動詞。'}
},
{
t:'The Bridge Builder',
ch:'文法核心二：關係子句／分詞／假設語氣',
tag:'關係子句・分詞・假設語氣',
src:'原創英文選文',
mins:8,
body:`<p>Mr. Chen, who designed the bridge near our town, often visits our school. The bridge, which was completed ten years ago, connects two villages that were once separated by a wide river. Students whose families live across the river now save thirty minutes every morning, and the road where buses used to wait is no longer crowded.</p><p>Walking across the bridge at sunrise, you can see fishermen casting their nets below. Surprised by its height, some visitors hold the railing tightly. Having listened to Mr. Chen’s stories, we understood that building a bridge is not only about steel and concrete. The workers, exhausted after long days, still checked every bolt twice.</p><p>“If I were young again,” Mr. Chen said, “I would study new materials and build bridges that move with the wind.” He wishes that every student could see how science serves people. He suggested that our class visit the bridge museum, and he insisted that each of us be given a chance to ask questions. “It is time you looked at the world like engineers,” he added. “If you had stood here ten years ago, you would have seen only water and doubt.”</p>`,
guide:`<p><strong>中文大意：</strong>設計鎮上橋梁的陳先生常到校分享。這座十年前完工的橋連接兩個村莊，讓學生每天省三十分鐘。清晨走過橋可見漁夫撒網；聽完他的故事，大家明白造橋不只是鋼筋水泥。他說若能年輕一次，會研究新材料；他希望學生看見科學如何服務人群，並建議全班參觀橋梁博物館。</p><p><strong>該章重點解析（關係子句）：</strong>who designed the bridge（人）、which was completed（物，非限定用法以逗號隔開）、that were once separated（限定用法）、whose families live（所有格）、where buses used to wait（地點）。</p><p><strong>分詞實例：</strong>Walking across the bridge（主動，現在分詞片語）；Surprised by its height（被動，過去分詞片語）；Having listened to...（完成式分詞，表先後）；fishermen casting their nets（分詞修飾名詞）。</p><p><strong>假設語氣實例：</strong>If I were young again, I would study...（與現在事實相反，be 動詞用 were）；He wishes that every student could see...；suggested / insisted that each of us be given（that 子句用原形動詞 be）；It is time you looked...（過去式表該做而未做）；If you had stood here, you would have seen...（與過去事實相反）。</p>`,
points:['who / which / that / whose / where 關係子句','現在分詞與過去分詞片語的主被動','完成式分詞 Having + p.p.','假設語氣：現在與過去相反、wish、It is time'],
quiz:{q:'In “Surprised by its height, some visitors hold the railing tightly,” why is “Surprised” used instead of “Surprising”?',a:'Answer: The visitors receive the feeling, so the past participle “Surprised” shows a passive meaning. “Surprising” would mean the visitors cause surprise in others. 中文說明：訪客是被高度嚇到，屬被動感受，用過去分詞 Surprised；Surprising 則表示令人驚訝的主動意義。'}
},
{
t:'Saving Water in a Dry Summer',
ch:'克漏字與文意選填策略',
tag:'克漏字・上下文線索',
src:'原創英文選文',
mins:7,
body:`<p>Last summer, our town faced a serious problem: it did not rain for almost two months. Rivers became narrow, and the water in the reservoir fell to its lowest level in twenty years. Because water was so <strong>(1) ______</strong>, the government asked every family to use less. In other words, there was not enough water for everyone.</p><p>At school, we learned simple ways to <strong>(2) ______</strong> water, such as turning off the tap while brushing our teeth and fixing leaking pipes at once. However, saving water at home was not enough. Farmers, who used the largest share, changed their methods too. Instead of flooding whole fields, they let water drip slowly near the roots of plants. As a result, crops still grew well, but much less water was <strong>(3) ______</strong>.</p><p>When the rain finally returned in September, people celebrated, but our teacher reminded us of an important lesson. A crisis can teach us good habits, yet those habits should not disappear when the crisis ends. If we continue to value every drop, the next dry summer will be easier to <strong>(4) ______</strong>.</p><div class="formula">(1) (A) scarce (B) plentiful (C) noisy (D) sudden　(2) (A) waste (B) conserve (C) pollute (D) borrow　(3) (A) wasted (B) invented (C) borrowed (D) celebrated　(4) (A) avoid noticing (B) deal with (C) give up (D) look for</div>`,
guide:`<p><strong>中文大意：</strong>去年夏天小鎮近兩個月沒下雨，水庫水位降至二十年最低，政府要求家家節水。學校教大家關水龍頭、修漏水管；農民改用滴灌，水滴在作物根部，收成不減但用水大減。九月雨回來了，老師提醒：危機教會的好習慣不該隨危機結束而消失。</p><p><strong>該章重點解析（上下文線索）：</strong>(1) 後句 In other words, there was not enough water 是定義線索，選 scarce（稀缺的）；(2) such as turning off the tap... 是舉例線索，選 conserve（節約保存）；(3) However 與 As a result 表轉折與結果，滴灌使水較少被 wasted（浪費）；(4) 全文主旨是培養習慣以應對下次乾旱，選 deal with（應對）。克漏字先看空格前後的連接詞與同義、反義線索，再代入選項檢查文意與搭配。</p>`,
points:['定義線索：In other words','舉例線索：such as','轉折與結果：However / As a result','代入選項檢查搭配與文意'],
quiz:{q:'What are the answers to the four blanks, and what clue helps with blank (1)?',a:'Answer: (1) scarce, (2) conserve, (3) wasted, (4) deal with. For blank (1), the next sentence “there was not enough water for everyone” defines the missing word. 中文說明：答案依序為 scarce、conserve、wasted、deal with；第(1)格靠後句的定義線索判斷。'}
},
{
t:'Less Waste, More Lunch',
ch:'篇章結構與段落重組',
tag:'篇章結構・段落功能',
src:'原創英文選文',
mins:7,
body:`<p>Every day after lunch, our school throws away buckets of uneaten food. This waste is not only a problem for the environment; it also means money and effort are being lost. Why does so much food end up in the trash?</p><p>One major cause is portion size. Students receive the same amount of rice and vegetables, whether they are hungry or not. As a result, smaller students often leave half of their meals untouched. Another cause is time. When lunch break is short, students rush to finish and throw away whatever remains.</p><p>For example, a survey in our school showed that on days with only twenty minutes for lunch, food waste increased by almost one third. In contrast, on Fridays, when students could choose a smaller portion, waste dropped sharply. These results suggest that the problem is not simply that students are picky.</p><p>Therefore, our school is trying two solutions. First, students can now choose between a regular and a small portion. Second, lunch break has been extended by ten minutes. If these changes work, other schools may follow. Reducing waste begins not with blame, but with better choices.</p>`,
guide:`<p><strong>中文大意：</strong>學校每天丟棄大量剩食，既傷環境又浪費金錢。原因有二：份量一律相同、午休時間太短。調查顯示午餐只有二十分鐘時廚餘增加近三分之一；週五可選小份量時廚餘大減。因此學校試行可選份量與延長午休十分鐘，減少浪費始於更好的選擇，而非責備。</p><p><strong>該章重點解析（段落功能）：</strong>第一段提出問題並以問句 Why...? 預告下文；第二段分析原因，One major cause / Another cause 標示並列；第三段舉例證明，For example 引出調查、In contrast 表對照、These results 收束；第四段提出解法，Therefore 表結論、First / Second 排列措施。段落重組題先找主題段與結論段，再用代名詞（This waste、These results）與連接詞判斷段落先後。</p>`,
points:['問題—原因—例證—解法的篇章結構','連接詞標示段落關係','代名詞回指判斷段落順序','主題段與結論段的辨識'],
quiz:{q:'Which paragraph gives evidence, and what words signal its function?',a:'Answer: The third paragraph gives evidence from a school survey. “For example” introduces the evidence, “In contrast” shows comparison, and “These results” sums it up. 中文說明：第三段以調查數據舉證，For example、In contrast、These results 是功能標記。'}
},
{
t:'The Volunteer Translator',
ch:'翻譯與句子改寫',
tag:'翻譯・句型改寫',
src:'原創英文選文',
mins:8,
body:`<p>When a new student from Vietnam joined our class, she understood very little Chinese. Although she smiled often, she seldom spoke, because she was afraid of making mistakes. Our teacher asked for a volunteer who could help her, and I raised my hand, even though my English was not perfect.</p><p>At first, we communicated with pictures and simple words. The lessons were translated by me into short sentences, and important notices were written on sticky notes for her. Not only did she learn Chinese faster than we expected, but she also taught us Vietnamese songs. The more we practiced together, the more confident she became.</p><p>By the end of the semester, she was able to introduce herself in front of the whole class. Her voice was so clear that everyone applauded. Helping her taught me that language is not just a subject to be tested; it is a bridge that connects people. Because of this experience, I now believe that a small act of translation can change a person’s school life. Even now, whenever she teaches me a new Vietnamese word, I write it carefully in my notebook and practice it aloud.</p>`,
guide:`<p><strong>中文大意：</strong>一位越南新同學中文不好，常微笑卻很少說話，怕犯錯。作者自願協助，先用圖片與簡單單字溝通，把課程翻成短句、重要通知寫在便利貼上。她學中文比預期快，也教大家越南歌；練習愈多，她愈有自信。學期末她能向全班自我介紹，作者體會到語言是連結人的橋梁。</p><p><strong>該章重點解析（關鍵句翻譯與改寫）：</strong>1) Although she smiled often, she seldom spoke.＝雖然她常微笑，卻很少說話；可改寫為 Despite smiling often, she seldom spoke.（Although + 子句 → Despite + V-ing）2) The lessons were translated by me into short sentences.＝課程被我翻成短句（被動語態）；主動改寫：I translated the lessons into short sentences. 3) Not only did she learn Chinese faster..., but she also taught us...＝她不但學得快，還教我們唱歌（Not only 置句首倒裝）4) The more we practiced, the more confident she became.＝練習愈多，她愈自信（愈…愈…）5) Her voice was so clear that everyone applauded.＝她的聲音如此清晰，大家都鼓掌（so...that 結果子句）6) Because of this experience＝由於這段經驗（Because of + 名詞片語；Because + 子句）。翻譯先抓主詞、動詞、連接詞，再調整中文語序。</p>`,
points:['Although 與 Despite 的改寫','主動與被動語態互換','Not only 倒裝與 so...that','the more...the more 句型翻譯'],
quiz:{q:'Rewrite “Although she smiled often, she seldom spoke” using “Despite,” and translate it into Chinese.',a:'Answer: Despite smiling often, she seldom spoke. 中文：雖然她常常微笑，卻很少說話。說明：Although 後接子句，Despite 後接名詞或動名詞，兩者皆表讓步。'}
},
{
t:'Should Every Student Learn an Instrument?',
ch:'英文作文攻略（審題／段落／轉折詞）',
tag:'英文作文・議論文示範',
src:'原創英文選文',
mins:8,
body:`<p>Should every student learn to play a musical instrument? Some people think music is only a hobby, but I believe learning an instrument benefits students in important ways. It develops patience, improves concentration, and gives students a healthy way to express their feelings.</p><p>First of all, practicing an instrument teaches patience. No one can play a difficult piece perfectly on the first try. Students must repeat small sections again and again until their fingers remember the movements. In addition, reading music and listening at the same time improves concentration, which also helps in other subjects such as mathematics and language.</p><p>Admittedly, instruments can be expensive, and practice takes time away from homework. However, schools can lend instruments to students who need them, and even fifteen minutes of daily practice can make a difference. The key is regular effort, not long hours.</p><p>In conclusion, learning an instrument is more than learning notes. It trains the mind, builds character, and brings joy that lasts long after graduation. For these reasons, every student should have the chance to try, whether the instrument is a piano, a violin, a flute, or a simple guitar.</p>`,
guide:`<p><strong>中文大意：</strong>作者主張每位學生都應學樂器：培養耐心、提升專注、提供健康的情緒表達。練習樂器需反覆磨練，讀譜與聆聽同時進行能訓練專注，對數學與語文也有幫助。作者承認樂器昂貴、練習占時間，但學校可出借樂器，每天十五分鐘也有成效。結論重申學樂器不只是學音符，更是訓練心智、建立品格。</p><p><strong>該章重點解析（審題與結構）：</strong>題目是 Should...? 的是非議論題，首段必須表態並預告理由（benefits...patience, concentration, express feelings）。第二段以 First of all、In addition 展開兩個理由並舉例；第三段 Admittedly 先承認反方、However 再反駁，是高分讓步寫法；末段 In conclusion、For these reasons 收束並回扣立場。轉折詞依功能選用：表順序 First / In addition，表讓步 Admittedly / However，表結論 In conclusion。寫作前先列大綱：立場一句、理由兩點、反方一句、結論一句，再動筆。</p>`,
points:['審題：是非議論題首段表態','段落安排：理由、讓步反駁、結論','轉折詞功能分類','大綱先行：立場—理由—反方—結論'],
quiz:{q:'What is the function of the third paragraph, and which words signal it?',a:'Answer: It admits the opposing view and then answers it. “Admittedly” introduces the concession, and “However” begins the rebuttal. 中文說明：第三段是讓步反駁段，Admittedly 承認反方觀點，However 提出回應。'}
}
];
