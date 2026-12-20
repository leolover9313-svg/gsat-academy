const passageGroupsScienceEnglish=[
{id:'phy-1',subject:'science',field:'physics',u:'運動與力',title:'小車煞車距離與初速',
passage:`<p>探究小組在水平跑道上讓同一輛小車以不同初速滑行，車輪鎖定後靠摩擦力停下。每次小車質量、跑道材質與起始位置相同，只改變初速，並量測從開始滑行到停止的距離；每種初速重複三次取平均，結果如下（示意數據）。</p><table><tr><th>初速 v（m/s）</th><th>1.0</th><th>2.0</th><th>3.0</th><th>4.0</th></tr><tr><th>平均煞車距離 d（m）</th><td>0.20</td><td>0.81</td><td>1.79</td><td>3.22</td></tr></table><p>小組注意到距離增加得比初速快，猜測 d 可能與 v 的平方成正比。</p>`,
qs:[
{q:'依表格，初速由 2.0 m/s 增為 4.0 m/s 時，煞車距離約變為原來的幾倍？',o:['約 2.0 倍，與初速成正比','約 4.0 倍，接近初速倍率的平方','約 6.0 倍，接近初速倍率的三倍','約 1.0 倍，幾乎不隨初速改變'],a:1,e:'3.22÷0.81≈3.98，約 4.0 倍；初速變 2 倍、距離約變 2²＝4 倍，支持 d 與 v² 成正比，而非與 v 成正比。'},
{q:'本實驗的變因安排，下列何者正確？',o:['操縱變因是小車質量，應變變因是初速','操縱變因是煞車距離，應變變因是跑道材質','操縱變因是初速，應變變因是煞車距離，質量與跑道為控制變因','操縱變因是跑道材質，應變變因是初速，距離為控制變因'],a:2,e:'研究者主動改變的是初速（操縱變因），量測結果是煞車距離（應變變因）；質量、跑道材質與起始位置保持相同，屬控制變因，避免干擾比較。'},
{q:'若條件不變，依 d≈0.20v² 推估初速 5.0 m/s 的煞車距離，下列何者最合理？',o:['約 5.0 m，但屬外推，仍應實測確認','約 2.5 m，因為距離只隨初速線性增加','約 12.5 m，因為係數應改用 0.50 計算','約 0.20 m，因為摩擦力會使距離固定不變'],a:0,e:'各組 d÷v² 分別約 0.20、0.20、0.20、0.20，故 d≈0.20v²；v＝5.0 時 d≈0.20×25＝5.0 m。但 5.0 m/s 超出原量測範圍，屬外推，跑道長度與摩擦狀況可能改變，須實測，不能宣稱必然精確。'}
]},
{id:'chem-1',subject:'science',field:'chemistry',u:'反應能量、速率與平衡',title:'鹽酸濃度與產氣速率',
passage:`<p>學生以鋅粒與鹽酸反應產生氫氣，量測收集 50 mL 氫氣所需時間。每次鋅粒質量與顆粒大小、鹽酸體積、溫度皆相同，只改變鹽酸濃度；每組重複兩次取平均，結果如下（示意數據）。</p><table><tr><th>鹽酸濃度（mol/L）</th><th>0.50</th><th>1.00</th><th>1.50</th><th>2.00</th></tr><tr><th>收集 50 mL 氫氣時間（s）</th><td>80</td><td>42</td><td>28</td><td>21</td></tr></table><p>小組以「50 mL ÷ 時間」估計平均產氣速率，討論濃度與速率的關係。</p>`,
qs:[
{q:'濃度 1.50 mol/L 時，平均產氣速率約為多少？',o:['約 0.56 mL/s','約 1.19 mL/s','約 2.38 mL/s','約 1.79 mL/s'],a:3,e:'平均速率＝50 mL÷28 s≈1.79 mL/s。注意時間越短代表速率越快，不能直接把時間當速率比較。'},
{q:'若下一組同時把溫度提高、濃度也提高，產氣變快，下列判讀何者正確？',o:['可確定變快完全是濃度提高造成的','無法分辨是溫度或濃度的作用，變因未控制好','可確定變快完全是溫度提高造成的','只要重複兩次，兩個變因同時改變也沒關係'],a:1,e:'原實驗控制溫度等條件、只改濃度，才能歸因於濃度。若溫度與濃度同時改變，兩者都可能影響速率，無法分辨各自作用，須一次只改一個操縱變因並設對照。'},
{q:'依表格證據，下列結論何者最恰當、未超出證據？',o:['濃度加倍時速率必精確加倍，任何濃度都適用','濃度越高時間越長，所以反應速率越慢','在本實驗範圍內，濃度越高，平均產氣速率大致越快','已證明反應的微觀機制，濃度再高也不會改變趨勢'],a:2,e:'速率依序約 50÷80＝0.63、50÷42＝1.19、50÷28＝1.79、50÷21＝2.38 mL/s，隨濃度上升而大致增加。但數據只涵蓋 0.50–2.00 mol/L，不能宣稱任何濃度都精確成正比，也未證明微觀機制。'}
]},
{id:'bio-1',subject:'science',field:'biology',u:'生態與生物多樣性',title:'濕地植被覆蓋與蜻蜓種類',
passage:`<p>生態社在同一濕地選四個面積相同、水深相近的樣區，以相同時間與方法調查水生植物覆蓋率與蜻蜓種類數。調查只記錄現況，未人為增減植物，結果如下（示意數據）。</p><table><tr><th>樣區</th><th>甲</th><th>乙</th><th>丙</th><th>丁</th></tr><tr><th>水生植物覆蓋率（%）</th><td>10</td><td>30</td><td>55</td><td>80</td></tr><tr><th>蜻蜓種類數（種）</th><td>3</td><td>6</td><td>9</td><td>11</td></tr></table><p>調查當天四個樣區天氣相同，調查人員也刻意避開清晨與黃昏蜻蜓活動量差異較大的時段。社員發現覆蓋率較高的樣區，蜻蜓種類也較多，討論能否直接下因果結論。</p>`,
qs:[
{q:'依表格，丁樣區與甲樣區相比，下列敘述何者正確？',o:['覆蓋率高 70 個百分點，蜻蜓多 8 種','覆蓋率高 70 個百分點，蜻蜓多 11 種','覆蓋率高 80 個百分點，蜻蜓多 8 種','覆蓋率高 8 個百分點，蜻蜓多 70 種'],a:0,e:'覆蓋率差＝80－10＝70 個百分點；種類差＝11－3＝8 種。整體趨勢是覆蓋率越高、種類越多，但這只是四個樣區的觀察結果。'},
{q:'下列何者最能說明「不能直接斷定植物覆蓋造成蜻蜓種類增加」？',o:['蜻蜓種類是整數，所以不能做任何比較','樣區面積相同，因此所有干擾因素都已排除','覆蓋率以百分比表示，因此不能與種類數並列','這是觀察性調查，水質、天敵等未控制因素也可能同時影響兩者'],a:3,e:'調查未操縱植物覆蓋，也未控制水質、食物、天敵、周邊環境等因素；相關不等於因果，可能有共同影響因素。面積與水深相近只能減少部分干擾，不能排除全部。'},
{q:'若要更嚴謹檢驗植物覆蓋的影響，下列設計何者最佳？',o:['只挑覆蓋率最高的樣區，多調查幾次即可證明因果','設多個條件相近的樣區，隨機分組增減植物並以相同方法重複調查','把四個樣區的蜻蜓全部移走，再比較覆蓋率變化','只記錄種類最多的那一天，避免低數值干擾結論'],a:1,e:'須有對照與重複：多個相近樣區隨機分組、只操縱植物覆蓋、其餘條件盡量相同並以相同努力量調查，才能較有力支持因果；挑選有利數據或只看單一樣區都會造成偏差。'}
]},
{id:'earth-1',subject:'science',field:'earth',u:'氣候與災害',title:'颱風豪雨與河川水位',
passage:`<p>颱風接近時，某河川上游雨量站與下游水位站每 3 小時記錄一次。警戒水位為 3.0 m，資料如下（示意數據）。</p><table><tr><th>時刻</th><th>00 時</th><th>03 時</th><th>06 時</th><th>09 時</th></tr><tr><th>過去 3 小時雨量（mm）</th><td>5</td><td>18</td><td>42</td><td>30</td></tr><tr><th>河川水位（m）</th><td>1.2</td><td>1.5</td><td>2.4</td><td>3.1</td></tr></table><p>這條河川上游山區坡度陡、集水範圍廣，雨水先匯入支流再進入主流。防災人員提醒：雨勢減弱不代表水位立刻下降，上游逕流到達下游需要時間，住在低窪地區的居民應留意官方發布的警戒訊息。</p>`,
qs:[
{q:'00 時至 09 時四個時段的累積雨量與水位變化，下列何者正確？',o:['累積雨量 65 mm，水位上升 3.1 m','累積雨量 42 mm，水位上升 1.9 m','累積雨量 95 mm，水位上升 3.1 m','累積雨量 95 mm，水位上升 1.9 m'],a:3,e:'累積雨量＝5＋18＋42＋30＝95 mm；水位變化＝3.1－1.2＝1.9 m。42 mm 只是單一時段最大值，不是累積量。'},
{q:'06 時至 09 時雨量由 42 mm 降至 30 mm，水位卻由 2.4 m 升至 3.1 m，最合理的解釋是？',o:['上游雨水逕流延遲到達下游，水位反應有時間落差','雨量減少必然使河川水位立刻同步下降','水位計在雨量減少時一定會自動歸零重測','警戒水位 3.0 m 會把河水向上吸引而升高'],a:0,e:'水位上升 3.1－2.4＝0.7 m。集水區逕流匯集與傳遞需要時間，下游水位常落後降雨高峰；因此雨勢稍減時仍不可鬆懈。'},
{q:'09 時水位 3.1 m 已超過警戒水位 3.0 m，下列防災推論何者最恰當？',o:['已證明堤防必然潰決，全市都應立即撤離','水位只超 0.1 m，所以完全不需要任何警戒','應提高警戒並依官方指示準備疏散，但不能僅憑此斷定堤防必然潰決','只要雨量不再增加，水位保證在下一時段降回安全值'],a:2,e:'3.1 m 超過警戒值 0.1 m，代表風險升高、應依官方資訊警戒與準備疏散；但單一水位數字不能證明堤防必然潰決，也不能保證下一時段下降，結論不可過度推論。'}
]},
{id:'eng-1',subject:'english',u:'閱讀測驗',title:'A Rain Garden at School',
passage:`<p>When students at a coastal high school noticed that rainwater rushed across their courtyard and flooded the bicycle area, they decided to test a small rain garden instead of asking for a larger drain. With help from a local gardener, they dug a shallow basin beside the path, filled it with gravel and soil, and planted native grasses whose roots could slow the water. A second, similar corner was left unchanged so the team could compare the two places after storms. For eight weeks, students measured how long standing water remained and counted insects visiting each corner on sunny afternoons. Their results suggested that the garden did not make rain disappear, but it held water long enough for more of it to soak into the ground. The planted corner also attracted more pollinators, although the students warned that weather and flowering time might have influenced those counts. At the end of term, they presented the project to the school and recommended expanding the garden only after another season of records. Their teacher praised the plan because it treated a familiar flood as a question that could be measured, compared, and improved step by step.</p><table><tr><th>Corner</th><th>Average standing water</th><th>Insect visits per 20 minutes</th></tr><tr><td>Rain garden</td><td>35 minutes</td><td>14</td></tr><tr><td>Unchanged corner</td><td>95 minutes</td><td>6</td></tr></table><p><small>Table: average results over eight weeks (illustrative data).</small></p>`,
qs:[
{q:'What is the main idea of the passage?',o:['Native grasses should replace all drains in coastal schools.','Students tested a rain garden and evaluated it with a comparison.','Insects are the main cause of flooding in school courtyards.','A larger drain is always the best answer to heavy rain.'],a:1,e:'主旨是學生以對照方式實測雨水花園：設置種植區與未改變的對照角落，量測積水時間與昆蟲造訪，再謹慎建議。並非主張全面取代排水設施。'},
{q:'According to the table, how much less time did standing water remain in the rain garden?',o:['35 minutes less','95 minutes less','14 minutes less','60 minutes less'],a:3,e:'未改變角落平均積水 95 分鐘，雨水花園 35 分鐘，差＝95－35＝60 分鐘，故少 60 分鐘。14 是昆蟲造訪次數，不是時間。'},
{q:'Why did the students recommend waiting before expanding the garden?',o:['They wanted more records because other factors might affect the results.','They found that the rain garden held water longer than the other corner.','They believed insects had damaged all the native grasses in the basin.','They planned to remove the unchanged corner before the next storm came.'],a:0,e:'文中提到天氣與開花時間可能影響昆蟲計數，且建議再記錄一季才擴大，顯示他們避免以八週資料過度推論；表格也顯示雨水花園積水時間較短（35 對 95 分鐘），而非較長。'}
]}
];
