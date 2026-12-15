// ==UserScript==
// @name         武林世界 Online 汉化（Murin World Online）
// @namespace    https://murin-production.up.railway.app/
// @version      2.9.22
// @description  Murin World Online 简体中文汉化：运行时覆盖层，默认中文，可在界面内切回英文对照原文
// @author       YG
// @match        https://murin-production.up.railway.app/*
// @run-at       document-start
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      scriptcat.org
// @icon         https://murin-production.up.railway.app/favicon.png
// @license      MIT
// @supportURL   https://scriptcat.org/zh-CN/script-show-page/9615
// @homepageURL  https://murin-production.up.railway.app/
// @antifeature  none
// ==/UserScript==

(function () {
  'use strict';

  /* ----------------------------- 数据 ----------------------------- */
  const DICT = {"Play":"开玩","Enter":"进入","I have an account":"我已有账号","Username":"用户名","Password":"密码","Name":"名字","Start with":"起手兵器","Sword":"剑","Saber":"刀","Fist":"拳","Next: your Sect →":"下一步：立门派 →","Your Sect":"你的门派","Sect name":"门派名","A name and a seal the Murim will learn.":"一个武林终将记住的名号与印章。","Seal glyph":"印文","Seal ink":"印泥","A weapon, a name and a Sect yet to build.":"一柄兵器、一个名字，还有一个待立的门派。","Sectless wanderer":"无门无派的游侠","Build a sect. Cultivate. Rule the Murim.":"立门派，修武道，主武林。","Murin World Online":"武林世界 Online","Sect Hall":"门派大厅","Closed Room":"闭关室","Library":"藏经阁","Training Yard":"演武场","Alchemy Hall":"丹房","Arena Hall":"比武堂","Infirmary":"医馆","Sect Gate":"山门","Storehouse":"库房","Inventory":"行囊","CP":"战力","Combat Power":"战力","Combat":"战斗","Combat Experience":"战意","Combat Sense":"战感","Cultivation":"心法","Techniques":"心法","Technique ×1":"心法 ×1","Gear":"装备","Equipment":"装备","Headwear":"头饰","Robe":"长袍","Boots":"靴","Amulet":"护符","Ring":"戒指","Weapon":"兵器","Weapon + Realm":"兵器与境界","Items":"物品","Empty":"空","HP":"气血","Stamina":"体力","Stamina regen":"体力回复","Strength":"力量","Agility":"身法","Body":"体魄","Body Score":"体魄评分","Body cap":"体魄上限","Mastery":"熟练","Armour":"护甲","Armour mitigation":"护甲减伤","Attack bonus":"攻击加成","Damage":"伤害","Strike":"出手","Cadence":"出手节奏","Affinity, Armour & Parry":"亲和、护甲与招架","Affinity, Speed & Dodge":"亲和、速度与闪避","HP & Stamina":"气血与体力","HP, Attack & Defense":"气血、攻击与防御","HP, Stamina & regen":"气血、体力与回复","External flat":"固定外功","Qi Density":"真气密度","Qi ceiling":"真气上限","Qi regen":"真气回复","Qi resistance":"真气抗性","Qi Clash weight":"真气对拼权重","Qi flat":"固定真气","Internal Energy":"内力","Max Qi":"真气上限","Dantian cap":"丹田上限","Realm":"境界","Third Rate":"三流","Second Rate":"二流","First Rate":"一流","Master":"宗师","Supreme Master":"超绝顶","Grandmaster":"化境","Profound":"玄境","Life and Death":"生死境","Natural":"自然境","Void":"空虚境","Martial Art slots":"武功栏位","Form hits (vs equal)":"招式命中（对同阶）","vs equal":"对同阶","Meditation":"打坐","Sheet":"属性","Act":"幕","Mission · Act 1":"任务 · 第一幕","Main Questline":"主线","Main Questline boss +":"主线首领 +","· Arena milestone +":"· 比武里程碑 +","Current Objective":"当前目标","Current":"当前","· Zone":"· 区域","Depart":"出发","Start here":"从这里开始","fights":"场战斗","· works up to Lv.":"· 营生可升至 Lv.","Known in the County":"名动乡里","Next:":"下一级：","No master":"尚无师父","In ruins. No master tends this place yet: step out through the Sect Gate, and whoever you bring back raises this hall.":"此处已成废墟。尚无师父打理：走出山门，把带回来的人扶上这个堂口。","The Main Questline brings the master":"主线任务会带来师父","One construction raises every work with a master.":"有一处营造、且有师父坐镇，所有营生才会升级。","The first win of the day pays Spirit Stones.":"每日首胜可得灵石。","Not enough Gold.":"黄金不足。","Sect Works":"门派营造","Sect Level":"门派等级","Build Lv.":"营造等级","Wandering Sect":"流浪门派","Nameless Sect":"无名门派","Retake the previous zone to follow the trail.":"先夺回上一个区域，才能循迹追下去。","Black Pine Pass":"黑松关","Bandit on the road":"路匪","Black Pine Chief: “":"黑松寨主：“","? Never heard of it.”":"？从没听说过。”","Golden Eye Shrine":"金瞳神殿","Old Ferry Town":"老渡镇","Northern Road":"北方官道","Wulin City":"武林城","cap 50%":"上限 50%","drag to rotate":"拖动旋转","actions/s":"次/秒","yrs":"年","yrs/training":"年/次修炼","12 / 15 yrs":"12 / 15 年","35 yrs":"35 年","10min":"10 分钟","Rewards":"奖励","History":"历史","Run total":"本轮合计","Arms":"护臂","Legs":"护腿","Head":"头部","Torso":"躯干","head":"头部","torso":"躯干","arms":"护臂","legs":"护腿","Shrine":"祠","Stance Break":"破防","Guard":"格挡","Dodge":"闪避","Parry":"招架","Counter":"反击","Clash":"交锋","Stance":"架势","Finisher":"终结技","Lv":"等级","Lv.":"Lv.","Flurry that covers the dodge. Beats Dodge in a Clash; loses to Guard, which holds blow by blow.":"连打封住闪避。交锋中压制闪避，却被格挡一击一击吃下。","Straight thrust that pierces Guard. Beats Guard in a Clash; loses to Counter, which intercepts the line.":"直线突刺，破格挡。交锋中压制格挡，却被反击截住来路。","Heavy blow that breaks the Stance. Beats Guard in a Clash; loses to Dodge, which has time to slip away.":"重击破架势。交锋中压制格挡，但闪避有足够时间避开。","Wide arcing cut that catches whoever dodges. Beats Dodge in a Clash; loses to Counter, which steps into the open arc.":"大幅横斩，专收闪避之人。交锋中压制闪避，却被反击抢入弧内。","Deception that makes Counter bite the bait. Beats Counter in a Clash; loses to Guard, which simply holds.":"诱敌之招，让反击上钩。交锋中压制反击，却被死守的格挡挡下。","Sword Qi launched from afar, no contact. Beats Counter in a Clash; loses to Dodge.":"远距剑气，不交刃。交锋中压制反击，却被闪避躲开。","Open ${e.name} fullscreen with slow motion":"全屏慢动作查看 ${e.name}","Win a fight landing ${e.parries} Parries.":"以 ${e.parries} 次招架赢下一战。","Take a technique to Great Mastery.":"将一门心法练到大成。","Take a single art to where it ends, and see what lies beyond.":"将一门武功练到尽头，看看尽头之后是什么。","When two swords stop at the same time, what remains between them?":"两剑同时停住时，剑与剑之间还剩下什么？","Whoever knows only one path mistakes the path for the world.":"只识一条路的人，会把那条路当成整个世界。","Look up long enough and the sky begins to show its paths.":"仰望得够久，天空自会显露它的路。","Next step: ${e.title}. ${e.detail}":"下一步：${e.title}。${e.detail}","Start: Fight ${u.index+1} · ${u.title}":"开始：第 ${u.index+1} 战 · ${u.title}","Error communicating with the server.":"与服务器通信失败。","Seal of the ${nd(e.sectName)}":"${nd(e.sectName)}之印","${u.snapshot.sectName} sect compound":"${u.snapshot.sectName} 门派驻地","×":"×","←":"←","→":"→","… Sect":"…门派","1st Form: Bite Lunge":"第一招：噬咬突刺","1st Form: Cadet's Thrust":"第一招：剑徒刺","1st Form: Demon Lord's Cut":"第一招：魔尊斩","1st Form: Dragon Shows Its Claw":"第一招：龙现爪","1st Form: First Blossom":"第一招：初绽","1st Form: First Fury":"第一招：初怒","1st Form: First Tiger at the Gate":"第一招：一虎当关","1st Form: Head Taker":"第一招：取首","1st Form: Phantom Draw":"第一招：幻引","1st Form: Plain Chop":"第一招：平劈","1st Form: Rock Splitter":"第一招：开石","1st Form: Serpent's Tongue":"第一招：蛇信","1st Form: Straight Fist":"第一招：直拳","1st Form: Sura's Howl":"第一招：修罗啸","1st Form: Swift Step Fist":"第一招：疾步拳","1st Form: Tangled Entry":"第一招：缠丝入","2nd Form: Bull Charge":"第二招：蛮牛冲","2nd Form: Chain of Five":"第二招：五连","2nd Form: Claw Rake":"第二招：裂爪","2nd Form: Door Breaker":"第二招：破门","2nd Form: Dragon Crosses the Field":"第二招：龙过野","2nd Form: Heavy Distant Fist":"第二招：重远拳","2nd Form: Labyrinthine Feint":"第二招：迷阵虚招","2nd Form: Plum Rain":"第二招：梅雨","2nd Form: Rending Charge":"第二招：撕裂冲","2nd Form: Rib Hook":"第二招：挑肋","2nd Form: Rising Cut":"第二招：上撩斩","2nd Form: Sapphire Trace":"第二招：青痕","2nd Form: Seven Turns":"第二招：七转","2nd Form: Shadow Severing":"第二招：断影","2nd Form: Spine Chop":"第二招：劈脊","2nd Form: Three Furies Rising":"第二招：三怒起","3rd Form: Back of the Blade":"第三招：刀背","3rd Form: Bloodied Guard":"第三招：血守","3rd Form: Boulder Guard":"第三招：磐石架","3rd Form: Coiled Dragon Guard":"第三招：盘龙架","3rd Form: Coiling Guard":"第三招：缠绕架","3rd Form: Crossed Forearms":"第三招：交臂","3rd Form: Crouching Tiger Guard":"第三招：伏虎架","3rd Form: Hackles Raised":"第三招：竖鬃","3rd Form: Haft Guard":"第三招：握柄守","3rd Form: Iron Guard":"第三招：铁架","3rd Form: Monolith Guard":"第三招：巨碑架","3rd Form: Muddled Cross-Guard":"第三招：乱架","3rd Form: Petal Screen":"第三招：落英障","3rd Form: Planted Step Guard":"第三招：扎根架","3rd Form: Veil Guard":"第三招：幕守","3rd Form: Wall of Fury":"第三招：怒墙","4th Form: Bewildered Thrust":"第四招：迷心刺","4th Form: Demon Hammer":"第四招：魔锤","4th Form: Demon's Fang":"第四招：魔牙","4th Form: Exploding Fist":"第四招：爆拳","4th Form: Five Furies Unleashed":"第四招：五怒尽放","4th Form: Five Tigers Break the Door":"第四招：五虎破门","4th Form: Heir's Judgement":"第四招：少主判","4th Form: Mad Bull Cleave":"第四招：疯牛劈","4th Form: Phantom Execution":"第四招：幻斩","4th Form: Plum Blossom Flare Burst":"第四招：梅花烈焰爆","4th Form: Point-Blank Divine Fist":"第四招：近身神拳","4th Form: Pounce":"第四招：扑","4th Form: Sentence of the Hall":"第四招：堂判","4th Form: Sura's Feast":"第四招：修罗宴","4th Form: The Dragon Descends":"第四招：龙降","4th Form: Venom Fang":"第四招：毒牙","5th Form: Bell-Ringing Return":"第五招：鸣钟回","5th Form: Dragon Turns Its Head":"第五招：龙回头","5th Form: Erratic Return":"第五招：诡回","5th Form: Ghost Riposte":"第五招：鬼回刺","5th Form: Gore":"第五招：角穿","5th Form: Returning Fury":"第五招：怒回","5th Form: Rockslide Return":"第五招：崩石回","5th Form: Sapphire Return":"第五招：青锋回","5th Form: Snake's Recoil":"第五招：蛇弹","5th Form: Tiger Turns Back":"第五招：虎回身","5th Form: Wrath's Return":"第五招：怒返","6th Form: Falling Petal Return":"第六招：落英回","6th Form: Monolith Pressure":"第六招：巨碑压","6th Form: Roaring Tiger":"第六招：虎啸","6th Form: Thousand Shadows":"第六招：千影","7th Form: Dragon Roars From Afar":"第七招：远龙吟","7th Form: Hundred Step Barrage":"第七招：百步轰","8th Form: Twenty-Four Blossoms":"第八招：二十四花","Alliance Hunter":"同盟猎手","Alliance Night Patrol":"同盟夜巡","Alliance hunters":"同盟猎手","Apex Master":"绝顶高手","Back-Alley Fist":"陋巷拳","Bamboo Hat":"竹笠","Bandit Lieutenant":"山贼头目","Bandit Sentry":"山贼哨兵","Bandit Underling":"山贼喽啰","Bandit camp":"盗匪营地","Beggar Sect":"丐帮","Beggars Dragon Palm Elder":"丐帮降龙长老","Beggars Drunken Elder":"丐帮醉长老","Beggars' courtyard":"丐帮院落","Black Dragon Medicine Ball":"黑龙丹","Black Pine Chief":"黑松首领","Black Pine Chief's Lair":"黑松寨主巢穴","Black Pine Outrider":"黑松游骑","Blade God Six Martial Clan":"刀神六大门派","Blood Cult":"血教","Blood Cult Sura Acolyte":"血教修罗侍者","Blood Cult Sura Sovereign":"血教修罗尊主","Blood Jade Ring":"血玉戒指","Blood Oath Headband":"血誓头带","Blood Shadow Steps":"血影步","Blooming Sword Qi":"绽放剑气","Breathing of Thousand Martials":"千武吐纳","Buddhistic Magical Circlet":"佛门法箍","Burning warehouse":"起火货栈","Butterfly Shadow Steps":"蝶影步","Captives' cell":"囚室","Circle Walker":"环行客","Cloth Headband":"布头巾","Cloth Martial Boots":"布制武靴","Cloud-Step Boots":"踏云靴","Cold Iron Bracers":"寒铁护臂","Cold Iron Gauntlets":"寒铁手套","Cold Iron Greaves":"寒铁护腿","Cold Iron Mail Vest":"寒铁锁甲","Cold Iron Saber":"寒铁刀","Cold Iron Sword":"寒铁剑","Cold Iron Thread Wraps":"寒铁丝缠","Copper Thumb Ring":"铜扳指","Corrected Flame":"正焰","Cotton Martial Robe":"棉布武袍","Crimson Circulation":"赤血周天","Crimson Tide":"赤潮","Crimson Zealot":"赤衣狂徒","Crushing Rock Exploding Fist":"碎石爆拳","Demonic Cadet Fist":"魔教弟子拳","Demonic Cadet Sword":"魔教弟子剑","Demonic Phantom Blade":"魔影刀","Diamond Fist":"金刚拳","Dock toll":"码头抽税","Dockside teahouse":"码头茶肆","Dragon Subduer":"伏龙手","Drifting Cloud Steps":"流云步","Eighteen Dragon Subduing Palms":"降龙十八掌","Elder Namgung Cheol-u":"南宫哲宇长老","Emei Disciple":"峨眉弟子","Emei Moonlit Sword":"峨眉明月剑","Entrance":"入口","Executioner Lamellar":"刽子手札甲","Executioner's Saber":"刽子手刀","Eye of the River":"江心之眼","Fallen Swordsman":"陨落剑客","False Beggar":"假乞丐","False Mount Hua Disciple":"假华山弟子","Ferry River-Guard":"渡口江卫","Ferry Toll Thug":"渡口恶徒","Ferryman Striders":"渡夫快靴","Fiery Dawn Qi":"炎曦真气","Five Fury Fist":"五怒拳","Five Tigers Breaking Door Saber":"五虎破门刀","Flame Hall Crimson Fire":"炎堂赤火","Flame Hall Mercenary":"炎堂佣兵","Flame Hall Recruit":"炎堂新丁","Fluttering Shadow Petals":"影花飘零","Fort ruins":"堡垒废墟","Frozen Palm":"寒冰掌","Frozen gorge":"冰封峡谷","Golden Aura":"金罡","Golden Eye Blade":"金瞳刀","Golden Eye Commander":"金瞳统领","Golden Eye Enforcer":"金瞳执事","Golden Eye Pilgrim":"金瞳行者","Golden Eye Troops":"金瞳部众","Golden Eye Veil":"金瞳面纱","Golden gate":"金门","Great Bear Pit Champion":"巨熊坑霸主","Green Forest":"绿林","Green Forest Outlaw":"绿林匪","Greenwood Brawler":"青林打手","Grey Wolf":"灰狼","Grey Wolf Fangs":"灰狼獠牙","Growing Flame":"渐燃之焰","Hall of blades":"兵刃堂","Hand on the Back":"背后一掌","Harbor tavern":"港口酒馆","Harmony of Yin and Yang":"阴阳调和","Headsman Elder":"刑首长老","Heart of the Plum Blossom":"梅花心诀","Heavenly Demon Crown":"天魔冠","Heavenly Demon Divine Cult":"天魔教","Heavenly Demon Shadow":"天魔影","Heavenly Demonic Sword Technique":"天魔剑法","Heavenly Silkworm Wraps":"天蚕缠手","Heavenly Snow Lotus Decoction":"天山雪莲汤","Heavy Handed Gloves":"重手拳套","Heavy Steel Sword":"重钢剑","Hemp Hand Wraps":"麻布缠手","Herbal Decoction":"药汤","Hired Swordsman":"雇佣剑客","Honed Qi":"砺气","Hundred Step Divine Fist":"百步神拳","Hwando":"环刀","Ice Palace Frost Warden":"冰宫霜卫","Ice Palace Palm Guard":"冰宫掌卫","Ice Palace Palm Guardian":"冰宫掌卫长","Ice Palace Sentinel":"冰宫哨卫","Imperial Court":"朝廷","Iron Saber":"铁刀","Iron Shirt Art":"铁布衫","Iron Sword":"铁剑","Jade Pendant":"玉佩","Lantern Bearer":"提灯人","Lesser Shaolin Elixir":"少林小还丹","Light Body Technique":"轻身术","Lightless corridor":"无光回廊","Lookout on the ridge":"岭上瞭望","Mad Bull Blade Art":"蛮牛刀法","Market street":"市集街","Mercenary Captain":"佣兵首领","Mercenary barracks":"佣兵营房","Mount Hua Mountain Heir":"华山传人","Mount Hua Plum Elder":"华山梅长老","Mount Hua Sect":"华山派","Mountain Robber":"山贼","Mountain monastery":"山间寺院","Muscle-Tendon Classic":"易筋真经","Namgung Ha-rin":"南宫夏琳","Namgung Sword Hall Heir":"南宫剑堂少主","Night Reaper":"夜罗刹","Nine-Ring Saber":"九环刀","North Sea Chill":"北海寒霜","North Sea Cold Iron":"北海寒铁","North Sea Ice Palace":"北海冰宫","North gate":"北门","One-Slash Sword":"一斩剑","Origin of Internal Energy":"内力之源","Ox-Tail Saber":"牛尾刀","Parry Master":"招架大师","Patched Beggar Robe":"百结丐袍","Peng Family Saber":"彭家刀法","Pilgrim Sutra Vestments":"行者经衣","Pine Pass Lookout":"松关哨","Plum Blossom Heart Method":"梅花心法","Plum Blossom Robe":"梅花袍","Plum Blossom Storm":"梅花骤雨","Plum Blossom Sword Technique":"梅花剑法","Plum Petal Steps":"梅瓣身法","Qi Gathering Pill":"聚气丹","Quanzhen Sword":"全真剑法","Raging Sura Blade":"怒修罗刀","Red Hair":"赤发","Right Guardian Heir":"右护法传人","Ring with Shaman Magical Energy":"巫力戒指","River Brawler":"江畔莽汉","River-Guard Coat":"江卫袍","River-Ward Talisman":"镇河符","Ronin of the gorge":"峡谷浪人","Rooftops at night":"夜色屋脊","Round 1: Emei":"第一轮：峨眉","Round 2: Peng":"第二轮：彭家","Sea Dragon Wake":"海龙惊涛","Sect Silk Robe":"门派丝绸长袍","Semifinal: Namgung Ha-rin":"半决赛：南宫夏琳","Seven Snake Duelist":"七蛇斗客","Seven Snake Sword":"七蛇剑","Seven Stars Edge":"七星锋","Seven Stars Qi Art":"七星真气诀","Seven Stars True Qi":"七星真气","Severed Tail Medallion":"断尾令","Shadow Clan Assassin":"影门刺客","Shadow Clan Blade":"影门刀","Shadow Clan Phantom Blade":"影门幻刀","Shadow Clan Scout":"影门斥候","Shadow Cowl":"影兜","Shaolin Elixir":"少林灵丹","Shaolin Temple":"少林寺","Shaolin Vajra Monk":"少林金刚僧","Shaolin Warrior Monk":"少林武僧","Shrine Vow Band":"神祠誓带","Shrine stairway":"神祠石阶","Sichuan Tang Clan":"四川唐门","Silver Needle":"银针","Soft Overcomes Hard":"以柔克刚","Soft Steel Sword":"柔钢剑","Southern Heaven Iron Sword":"南天铁剑","Southern Sea Sword Sovereign":"南海剑尊","Staggering Palm":"踉跄掌","Steady Origin":"固本","Steel Bracers":"钢护臂","Steel Thread Wraps":"钢线护腕","Still Dantian":"静守丹田","Sun and Moon Steps":"日月步","Sword Blood":"剑血","Sword Prodigy":"剑道奇才","Sword Specialist":"剑术专精","Taiji Qi Gong":"太极气功","Taiyi Flummox Sword":"太乙迷魂剑","Taoist Talisman":"道符","Teahouse":"茶馆","Ten Thousand People Clan":"万人帮","Tendon Changing":"易筋","The Eye of the River":"江心之眼","The Ferrymaster":"渡主","The ferry":"渡船","The final":"决赛","The gang's forge":"帮派铁铺","The shrine's eye":"神祠之眼","Third Rate Peak":"三流巅峰","Thousand Martials":"千武","Thousand-Year Ginseng Decoction":"千年人参汤","Tiger Bone Decoction":"虎骨汤","True Demon Captain":"真魔头目","Uncommon Acupoints":"奇穴","Universal Origin Art":"万源功","Unorthodox Alliance":"邪道同盟","Vanguard Captain":"先锋首领","Veiled Assassin":"蒙面刺客","Village rooftops":"村中屋顶","Wandering Ronin":"游荡浪人","White Dragon Blade":"白龙刀","Wild Beasts":"野兽","Wild Dance Blade":"狂舞刀","Willow-Leaf Saber":"柳叶刀","Wolf in the foothills":"山麓之狼","Wudang Champion":"武当魁首","Wudang Counter-Sword Elder":"武当破剑长老","Wudang Sect":"武当派","Wudang Taiji Disciple":"武当太极弟子","Wulin Champion":"武林魁首","Yangtze Dock Boss":"长江码头龙头","Yijin Jing":"易筋经","Zhongnan Sect":"终南派","+10% against Dodge":"+10% 对闪避","+10% against Parry":"+10% 对招架","+12% against Dodge":"+12% 对闪避","+12% against Parry":"+12% 对招架","+15% against Dodge":"+15% 对闪避","+15% against Parry":"+15% 对招架","+20% against Parry":"+20% 对招架","+28% damage against anyone who is under Illusion":"+28% 伤害，对陷入迷幻者","+30% against Parry":"+30% 对招架","+8% against Parry":"+8% 对招架","A Beggars' Association elder's robe; every patch hides a layer of tough hemp.":"丐帮长老的长袍；每块补丁底下都藏着一层粗麻。","A Taoist steel sword of the Quanzhen Sect, balanced for long bouts and patient breathing.":"全真教的道家钢剑，剑势均衡，宜久斗，宜缓息。","A broad cold iron dao (九環刀) with nine rings along its spine; the rings ring, and the guard breaks under the weight.":"宽身寒铁刀（九環刀），刀脊嵌九环；环声一响，敌架便在重压下崩开。","A broad, thick-spined steel jian (重劍); it wants a strong arm, and a guard that meets it gives ground.":"宽身厚脊的钢剑（重劍）；非臂力雄浑者不能使，硬接者必退。","A cold steel sword (花劍) in a sheath painted with a blood-red camellia; it is meant to end a duel in one draw.":"寒钢长剑（花劍），鞘上绘一朵血红茶花；此剑为一击定胜负而生。","A dao of North Sea cold iron, frost along its broad edge; it does not dull however long the fight.":"北海寒铁所铸之刀，宽刃凝霜；战得再久，锋亦不钝。","A jian of North Sea cold iron, far harder than steel; it holds its edge through the longest exchange.":"北海寒铁所铸之剑，远硬于寻常精钢；久战百回，锋刃不折。","A lost body art of Mount Hua, restored from the leader's secret vault: the body dissolves into petal shadows between continuous barrages. Made to cross torrents of multi-hit blows without tiring the dodge and return quickly to the sword's tempo.":"华山失传的身法，自门主秘库中重现：连绵攻势之间，身形散作落花之影。专为穿过多段连击的洪流而设，闪避不疲，转瞬便归剑势。","A plain curved iron dao with a ring pommel.":"朴拙的弯身铁刀，刀首带环。","A plain iron jian, the blade every wanderer starts with.":"一柄素铁剑，游侠皆自它起手。","A slender steel dao (柳葉刀) curved like a willow leaf, light enough to turn in mid-swing.":"细长钢刀（柳葉刀），刀身弯如柳叶，轻得能于挥斩中途变招。","A steel dao (牛尾刀) whose blade swells toward the tip like an ox's tail; it chops more than it cuts.":"钢刀（牛尾刀），刃至刀尖渐阔如牛尾；与其说削，不如说劈。","A supple steel blade (軟劍) worn coiled around the waist; it whips out faster than the eye follows.":"柔钢软刃（軟劍），可缠于腰间；抽出时快过目追。","A synthesis of the Precious Library's breathing methods from the Origin of Internal Energy: it focuses on unusual Acupoints, pairs with any art and steadies Qi and Stamina recovery.":"融珍宝阁诸家吐纳法、自《内力本源》化出：专走奇穴，可与任何武功相配，并稳住真气与体力的回复。","Archer's thumb ring; the grip stays firm through bruised meridians.":"弓手扳指；纵经络淤伤，握亦不松。","At the Golden Eye Shrine, impostors dressed as Mount Hua, the Beggars and every other sect serve those who paid to strangle your Sect before it was born: the Golden Eye Troops. In the shrine's pit, they train against captives.":"金瞳神祠之中，乔装华山、丐帮及各门各派的假冒者，皆听命于当年出钱、要在你门派未生之前便将其扼杀之人——金瞳兵。祠底深坑里，他们以俘虏试刀。","Basic cultivation pill that condenses stable Qi in the Dantian.":"基础修行丹药，可凝稳真气于丹田。","Blackened iron scales laced in red, worn by the Blade Six over their robes.":"熏黑铁鳞以红绳系连，刀神六派罩于长袍之外。","Bleed +1: each open cut takes 0.8% of the torso per second, up to 5 cuts, for 6s after the last":"流血 +1：每道伤口每秒夺去躯干 0.8% 气血，最多 5 道，至最后一道后持续 6s","Bleed: each open cut takes 0.8% of the torso per second, up to 5 cuts, for 6s after the last.":"流血：每道伤口每秒夺去躯干 0.8% 气血，最多 5 道，至最后一道后持续 6s。","Blood Cult jade that drinks a little of every wound it opens.":"血教玉佩，每开一道伤口便饮一分血。","Bronze ferry token etched with calming currents that steady the Dantian.":"青铜渡牌，牌上刻定水纹，可安丹田。","Burn: loses HP in ticks while the fire lasts, and wipes out Chill.":"灼烧：火焰存续时持续扣气血，并驱散冰寒。","Carved from the tail tip of the Golden-haired Gumiho; its foxfire deepens the Dantian.":"取金毛九尾狐尾尖雕成；其狐火可深固丹田。","Chill: each charge slows Forms and Dodge; 3 charges freeze into a 0.8s Stun. Burn wipes out Chill.":"冰寒：每层拖慢招式与闪避；满 3 层冻成 0.8 秒眩晕。灼烧可驱散冰寒。","Cold Iron forged at the edge of the North Sea Ice Palace; it holds through the longest winter war.":"北海冰宫之畔锻出的寒铁；纵是最漫长的冬战，亦不损分毫。","Cold Iron shin guards that keep the legs whole through long exchanges.":"寒铁护胫，久战百回，双腿不废。","Cold iron bracers that turn swords aside from the forearm through the longest fight.":"寒铁护臂，战至最后，剑锋亦偏于前臂之外。","Combo and Feint. The tangled core of the Taiyi Flummox Sword: plane changes with no clear pattern. Whoever reacts defends the air, pays the reaction for nothing and opens a Clash advantage for the next blow; whoever ignores the Feint takes a shallow cut, loses Stance and falls into Illusion.":"连招与虚招。太乙迷魂剑的乱势核心：剑面转换毫无定轨。应招者只顾护住空处，白费反应，反将下一击的交锋先机拱手送出；若无视虚招，便要吃一记浅削，折了架势，坠入迷幻。","Combo. A cut that rises from hip to shoulder, for whoever has lost the fear of opening their own guard. If it lands, it rattles the opponent's Stance: the path to the Demon's Fang.":"连招。自胯至肩的一记上撩，为那些已不畏自开门户者所设。一旦命中，敌之架势便为之动摇：此即通往魔牙之路。","Combo. A short leap with both front paws clawing diagonally: two blows in a single advance.":"连招。短跃而起，双前爪斜斜撕落：一进之间，两击连环。","Combo. Mount Hua's rain of blossoms: dozens of points in the air, only one real. Neither Parry nor Dodge finds the right one, and whoever is hit loses more Stance.":"连招。华山落英缤纷：空中数十点寒光，真者只一。招架与闪避皆寻不着实处，中者失架更多。","Combo. Seven angle changes in a single blow, Suh Deng's art. Whoever tries to Parry defends the wrong curve: Parry against it almost never works, and whoever is hit loses more Stance.":"连招。一击七换角，徐登之艺。招架者防的是错的弧线：几乎架不住，中者失架更多。","Combo. The Blade Clan's saber emerges from the body's own shadow: whoever dodges goes where the blade's phantom was.":"连招。刀门之刀自肉身影中生出：闪避者偏往刀影所在。","Combo. The Hundred Step Divine Fist's light blow: a thin, straight golden streak that lands before the other finishes the Dodge.":"连招。百步神拳的轻击：一道细直金线，先于对手闪避落定。","Combo. The Sura charges in screaming, saber coming from above: whoever Parries the blow pays in Stamina.":"连招。修罗嘶吼扑至，刀自上方劈落：招架者以体力偿付。","Combo. The blade leaves a sapphire trail in the air, like the monolith's marks: feints high and cuts low. Whoever is hit loses more Stance.":"连招。刀锋在空里拖出一线青碧，如碑上刻痕：上虚下实。中者失架更多。","Combo. The blade shows one cut and delivers another: the Parry against it often fails, and whoever is hit loses more Stance.":"连招。刀示一刀，落另一刀：招架多半落空，中者失架更多。","Combo. The bull that does not dodge: the body comes behind the blade and crushes. Even when Parried, it shakes the Stance of whoever Parried.":"连招。不闪之牛：以身随刀而碾。纵被架住，也震得架者架势动摇。","Combo. The cut of the Cheon Family Lords, the shadow of the Sword Force's first blow: heavy with demonic Qi, made to win the Clash.":"连招。千家诸主之斩，剑势首击之影：缠着魔气，为夺交锋而设。","Combo. The dragon crosses the field from side to side: the palm sweeps the guard, and even parried, it rattles the Stance of whoever parried.":"连招。游龙横贯全场：一掌扫开守势，纵被架住，也震得架者架势摇晃。","Combo. The dragon shows its claw before its body: a heavy palm that makes the arm of whoever parries tremble and lose breath.":"连招。龙先露爪后现身：一掌沉雄，架者手臂发麻，气息一泄。","Combo. The first blossom opens at the sword's tip: a thrust with a false petal beside it, which already confuses whoever wants to Parry.":"连招。首朵花绽于剑尖：一刺之侧另生虚瓣，已足乱招架之心。","Combo. The first blow of the series cracks the stone: whoever parries feels the bone tremble and loses Stamina.":"连招。这一路首击裂石：架者骨头发颤，体力流失。","Combo. The first fury is the smallest: a straight punch that exists only so the second can follow.":"连招。首怒最轻：一拳直出，只为让第二拳跟上。","Combo. The first punch the Academy teaches: straight, from the shoulder, no frills. It opens the chain and measures the distance.":"连招。武院所授第一拳：自肩直出，不饰不花。开链，亦量距。","Combo. The first thrust the Demonic Academy instructor teaches: straight, short and repeated a thousand times a day. It costs almost nothing and recovers fast, so it opens any chain.":"连招。魔教武院教习所授第一刺：直、短，一日千遍。耗力极微，回气极快，可起任何连招。","Combo. The first tiger hits the door with its whole body: whoever parries feels the arm tremble and loses breath.":"连招。首虎以身撞门：架者手臂发麻，气息一窒。","Combo. The five blows of the series, one glued to the next, on the same spot: whoever is hit loses more Stance.":"连招。五击相衔，尽落一处：中者失架更多。","Combo. The hook that comes in under the elbow and sinks into the ribs: whoever parries loses their breath anyway.":"连招。钩自肘下钻入，直取肋间：架住也难免气息一断。","Combo. The overhead cut the Punishment Hall executioner learns before anything else: the saber rises once and falls with the weight of the whole body. Slow to leave, heavy to hold.":"连招。刑堂刽子手最先学的劈山之势：刀只举一次，全身之重随之而落。出手慢，持之沉。","Combo. The saber returns along the same path and comes down again, now slanted, aiming at the nape of whoever bent to parry. If it lands, it rattles the opponent's Stance.":"连招。刀循原路回，再斜斜落下，专取俯身招架者的后颈。若中，对手架势震荡。","Combo. The same straight line, now loaded with Shaolin's weight: even when Parried, the fist pushes like a cart rolling downhill and shakes the Stance.":"连招。仍是那条直线，只是压上了少林的份量：纵被架住，拳势也如推车下坡，震得架势不稳。","Combo. The second and third tigers together, from above and from the side. If parried, it breaks open the guard of whoever parried, and the chain continues through the gap.":"连招。二虎三虎并出，一自上，一自侧。若被架住，便撕开架者守势，连招顺隙而入。","Combo. The second, third and fourth furies, one after another, rising from stomach to chin: even parried, it rattles the Stance of whoever parried.":"连招。二怒、三怒、四怒接踵而起，自腹直上颌下：纵被架住，也震得架者架势摇晃。","Combo. The simple blow, the basic 초식, in the hands of someone with far too much strength: wide, from above, with the whole body. Whoever Parries pays in Stamina.":"连招。最简的一击，最基础的招式，落在力气过剩的人手里：大开大合，自上而下，全身相随。招架者以体力偿付。","Combo. The tip goes in and out like a snake's tongue: fast, without warning, aiming at the angle no one guards. Already hard to Parry.":"连招。剑尖吞吐如蛇信：快而无声，专取无人守的角度。已然难架。","Combo. The whole body advances behind the saber's tip. Even when Parried, it shakes the Stance of whoever Parried.":"连招。全身随刀尖推进。纵被架住，也震得架者架势动摇。","Combo. The wolf shifts its weight to the hind legs and darts low: the bite catches an arm or thigh and leaves Bleed.":"连招。狼把重心挪向后腿，低身猛窜：一口咬住手臂或大腿，留下流血。","Combo. Two crossed cuts at a swapped angle that tire the wrist without setting a base, but already cloud the reading of whoever tries to Parry and leave the opponent under Illusion.":"连招。两道交错的斜斩换了角度：空耗腕力却不成根，只搅乱招架者的判断，使对手陷入迷幻。","Combo: the Form that opens the investida gets +10% in the Clash":"连招：起手之招在交锋中 +10%","Counter. After a Dodge, the fist answers in a straight line before the attacker recovers their line and already takes the lead of the chain.":"反击。闪避之后，一拳直出，抢在对手重拾架势之前落下，先手入链。","Counter. After a Dodge, the sapphire returns like lightning and leads the next chain. It is the Form the Lord uses to clash his blade against the other's.":"反击。闪避之后，青碧刀光如电而回，领起下一段连招。此招正是尊主用来与他人对刀的。","Counter. After a clumsy Dodge, the tip returns at a crooked, inelegant angle, giving back Illusion to pull the next chain already in the confusion.":"反击。闪避狼狈，剑尖便歪斜而回，不工不整，却还以迷幻，趁对手心乱牵出下一段连招。","Counter. After a dodge, the saber's shadow is already on the other side: the cut returns and leads the next chain.":"反击。一闪之后，刀影已在另一侧：回斩再至，领起下一段连招。","Counter. Right after a Dodge, the bull returns head down and crushes, and already leads the next chain.":"反击。闪避甫毕，蛮牛低头再撞，碾压而下，已领起下一段连招。","Counter. The dragon turns its head toward whoever touched it: after a dodge, the palm returns it and leads the chain.":"反击。龙首回望触它之人：闪避之后，一掌送还，牵起连招。","Counter. The fury that returns stronger: right after a dodge, the fist returns and already leads the chain.":"反击。怒意回得更盛：闪避方毕，一拳已还，领起连招。","Counter. The hillside that collapses back: after a dodge, the fist comes from the side and leads the chain.":"反击。半边山倾塌而回：闪避之后，一拳自侧而来，领起连招。","Counter. The petal that falls and returns with the wind, an echo of Mount Hua's Falling Petal Sword: right after a Dodge, the tip returns and already leads the chain.":"反击。落瓣随风再起，如华山落花剑之余响：闪避方毕，剑尖已回，领起连招。","Counter. The rage returns the blow: right after a Dodge, the saber already cuts back and leads the next chain.":"反击。怒意回还：闪避之后，刀锋已然回斩，顺势带起下一段连招。","Counter. The snake that recoils to bite: right after a Dodge, the sword returns along the same path and already leads the next chain. Also serves to clash the blade against an incoming blow.":"反击。毒蛇回噬：闪避之后，长剑沿原路回刺，顺势带起下一段连招。亦可持剑硬撼来招。","Counter. The tiger that turns midleap: after a dodge, the saber returns heavy and already leads the chain.":"反击。猛虎跃中回身：闪避之后，刀势沉重回劈，顺势带起连招。","Counter: the reversal strikes at 100% of the Form's damage":"反击：回击造成该招 100% 的伤害","Created by the Cult's 21st Lord: the master places a hand on the disciple's back and pushes the flow through Blood Points he could never open alone. Whoever learns this way never forgets the path, and the Dantian grows wide.":"魔教第 21 代教主所创：师尊按掌于弟子后背，将其气机推过独力难开的血穴。如此得法者，终身不忘其径，丹田亦为之开阔。","Dark cloth woven through with threads of cold iron; light as cloth, hard as a blade at the knuckles.":"玄黑布面间织寒铁丝；轻若布帛，指节处却硬如刀锋。","Dark crimson band an acolyte ties on the day of the Blood Cult oath.":"血教立誓之日，弟子系上的暗红束带。","Dark iron crown of the Cult's guardians; a blood stone burns above the brow.":"魔教护法的玄铁冠；额上一枚血石如燃。","Deep hood of the Shadow Clan; the face stays in darkness and blows slide off it.":"影门的深兜帽；面容隐于幽暗，兵刃自其上滑过。","Demonic Academy elixir: grants +20 yrs of Internal Energy with safe absorption.":"魔教武院丹药：可增 +20 年内力，且吸收无险。","Exposed: caught in the blind spot: no Dodge, and can only react with a ready Guard, no improvising; a blow from the flank leaves Exposed.":"破绽：落入死角——不可闪避，只能以早已备好的格挡应对，无从临机变招；自侧翼中招者即留破绽。","Fangs and claws of the mountain grey wolves: the pounce comes fast and low, the bite opens the flesh and, when the prey staggers, the wolf leaps over it.":"山灰狼的獠牙与利爪：扑势又低又快，一口咬开皮肉；猎物踉跄之际，狼已跃身而过。","Feint: if the opponent reacts (Guard, Dodge or Counter), nothing lands, it costs half and the next Form lands with +22% Clash":"虚招：若对手应变（格挡、闪避或反击），此招不中，只耗半数，下一招以 +22% 交锋命中","Finisher. A dry thrust that comes out of the tangle: weak alone against whoever kept a cool head, but tears deep into whoever is still lost in the Illusion and pushes the Stance down.":"终结技。自缠斗中脱出的一记冷刺：对心神未乱者平平无奇，却能深剜仍困于幻象之人，并压下其架势。","Finisher. Against whoever is open, the phantom and the blade arrive together at the same point: the cut goes in deep and leaves Internal Injury.":"终结技。对露破绽者，幻影与刀刃同至一处：一刀深入，留下内伤。","Finisher. All five tigers at once on whoever was left open: the door falls and the other is left in Stun beneath it. The heaviest blow among the Epic sabers.":"终结技。五虎齐落于露破绽者：门户崩倒，其人被压在门下，眩晕不起。史诗刀法中至重的一击。","Finisher. Crouch, leap in an arc and land with the front paws on the prey: whoever is underneath is left Stunned.":"终结技。屈身跃出一道弧线，以前爪踏落猎物：被压其下者陷入眩晕。","Finisher. Mount Hua's 매화폭: the stomp drives into the ground, the force rises through the waist and the blade tears from bottom to top in an explosion of petals. Too heavy for the Guard to hold, it breaks the Stance of whoever was left exposed.":"终结技。华山梅花爆：一脚踏地，劲自腰起，刀锋自下而上撕开，如落梅骤绽。其势过重，格挡难承，专破露破绽者的架势。","Finisher. The Hall's sentence: a single vertical cut against whoever is open, with no effect beyond its own weight. It's the blow that hurts most among the Common arts.":"终结技。本堂之判：对露破绽者一记竖直劈落，别无花巧，只凭自身分量。凡品武学中伤人之最。","Finisher. The Mad Bull Blade's cut, force against force: falls on whoever was left open and leaves them Stunned.":"终结技。疯牛刀之斩，以力撞力：落于露破绽者身上，令其眩晕。","Finisher. The Sura's feast upon someone left open: the art's heaviest cut, which leaves the opponent Stunned.":"终结技。修罗之飨，落于露破绽者：本门至重的一斩，中者眩晕。","Finisher. The accumulated force of the five blows bursts inside whoever was left open, like rock with gunpowder: Internal Injury.":"终结技。五击蓄劲在露破绽者体内炸开，如岩中藏药：内伤。","Finisher. The dragon descends from the sky on whoever was left open: the palm passes through the body and the force stays in the organs, as Internal Injury.":"终结技。龙自天降，压向露破绽者：一掌透体，劲留脏腑，遂成内伤。","Finisher. The fist comes down like a hammer on whoever was left open and leaves them in Stun. The blow that ends the cadet's training.":"终结技。拳如落锤，砸向露破绽者，令其眩晕。终结学童修业的一击。","Finisher. The five furies in a single blow on whoever was left open: the whole body stops, in Stun.":"终结技。五怒并作一击，落于露破绽者：周身一僵，陷于眩晕。","Finisher. The judgment of the Cult's heir upon someone left open: leaves the opponent Stunned before the demonic Qi.":"终结技。魔教少主之判，落于露破绽者：魔气临身，对手眩晕当场。","Finisher. The monk plants his foot and fires pressed against the open chest: dozens of temple bells ring together, the chest caves in with Internal Injury and the Stance gives way.":"终结技。僧人立桩，一掌贴住空门胸口发出：数十口寺钟齐鸣，胸膛塌陷、内伤加身，架势随之溃散。","Finisher. The strike when the guard opens: the blade bites deep and leaves Internal Injury, the venom that keeps running after the snake retreats.":"终结技。门户一开即出的一击：刀锋深咬，留下内伤——如蛇退之后仍在游走的毒。","Finisher. When the other's guard gives way, the cadet drives the point in like a fang. It only comes out against whoever is open, and it ends the chain: the blow that separates those who pass the exam from those who stay.":"终结技。对手架势一松，学童便如獠牙般刺入。此招只对露破绽者出手，且终结整段连招：分出过考者与留级者的一击。","Finisher: also lands once the target's Stance drops to 25%":"终结技：目标架势降至 25% 后亦可命中","Flurry: 24 blows; each contests the Guard or Dodge, which tire with every blow. After a Combo or a Parry that stole the lead, the opponent's Parry starts already tired":"疾攻：24 击；每一击都与格挡或闪避相搏，二者越挡越疲。若以连招或招架夺得先手，对手的招架一出便已露疲。","Folded talisman inked by a Taoist; Qi gathers in the Dantian a little faster.":"道人朱笔所书的折符；真气聚于丹田稍快。","Forged by Ou Sunwoong from the horn of the White Dragon Imoogi for Cheon Yeo Woon; pearl-white, nearly weightless, and it repels poison.":"欧善雄以白龙螭之角为千如云所铸；珠白之色，几乎无重，且能却毒。","Gilded bronze band hammered in temple incense that shields the meridians and empowers strikes.":"于寺院香火中锻打的鎏金铜环，护住经脉，增益出招。","Gilded hemp vestments stitched with protective sutras from the Golden Eye Shrine.":"金瞳祠鎏麻法衣，缝有护身经文。","Gilded shrine raiment woven to sharpen awareness and channel flowing chains.":"鎏金祠衣，织成可锐其感知、顺其连招之势。","Golden circlet of binding sutras that steadies the mind and guards the skull.":"束经金冠，定心神、护颅骨。","Green jade worn at the sash; it settles the breath.":"系于腰间的青玉；能使气息沉定。","Hae Ak-Cheon's technique for crossing mountains without a trail: the weight shifts to the tips of the toes and the body does not tire. It dodges little, but almost for free.":"海岳天传下的无径越山之法：重心移至足尖，行而不倦。闪避不足，却几乎不耗。","Heavy cold iron gauntlets; a blow guarded by them still shakes the guard apart.":"沉重寒铁护手；以之格挡，来击仍会震得架势溃散。","Heavy river-warden vestments built to hold footing on slick ferry decks.":"沉重的河巡长衣，专为在湿滑渡船甲板上稳住脚步而缝制。","Ho Jong-Dae's named sword (南天鐵劍), broken by Baek Muja and reforged from its own shards; heavy, and it remembers every master.":"许宗大成名之剑「南天鐵劍」，为白武子所断，又以自身残片重铸；沉手，且记得每一位主人。","If the Guard fails, holds 18% of the blow":"格挡被破时，仍卸去此击 18%。","If the Guard fails, holds 20% of the blow":"格挡被破时，仍卸去此击 20%。","If the Guard fails, holds 25% of the blow":"格挡被破时，仍卸去此击 25%。","Illusion: for 1.5s, every reaction (Guard, Dodge, Counter) loses strength in the Clash, 12% less":"幻象：1.5s 内，交锋中的一切应手（格挡、闪避、反击）力道减 12%。","Illusion: for 1.5s, every reaction (Guard, Dodge, Counter) loses strength in the Clash, 14% less":"幻象：1.5s 内，交锋中的一切应手（格挡、闪避、反击）力道减 14%。","Illusion: for 1.5s, every reaction (Guard, Dodge, Counter) loses strength in the Clash, 16% less":"幻象：1.5s 内，交锋中的一切应手（格挡、闪避、反击）力道减 16%。","Illusion: for 1.5s, every reaction (Guard, Dodge, Counter) loses strength in the Clash.":"幻象：1.5s 内，交锋中的一切应手（格挡、闪避、反击）皆告疲软。","In the ruins of the fort, Elder Namgung Cheol-u pulls the cloth from his eye, and the eye is gold. Namgung Ha-rin sees it all, and your name is cleared before the Alliance. He was the Eye of Heaven, one of four. In your master's diary, the hand that drew the seal writes another name: Yeon Ho-gyeong.":"城堡废墟之中，南宫铁雨长老揭去覆眼之布，那只眼睛竟是金色。南宫河琳目睹一切，你的名声遂在同盟面前洗清。他乃「天目」，四人之一。在你师父的日记里，绘下印记的那只手写下了另一个名字：延浩庆。","Internal Injury: 12% of the blow over 3 ticks":"内伤：承受此击 12% 的损伤，分 3 段结算。","Internal Injury: 14% of the blow over 3 ticks":"内伤：承受此击 14% 的损伤，分 3 段结算。","Internal Injury: 16% of the blow over 3 ticks":"内伤：承受此击 16% 的损伤，分 3 段结算。","Layered silk of an inner disciple, woven tight enough to turn a glancing edge.":"内门弟子的叠层丝袍，织得紧密，足以滑开擦身之刃。","Light boots favoured by Qinggong adepts; each step costs less breath.":"轻功好手偏爱的软靴；每迈一步，耗气更少。","Light cloth wraps woven with fine steel thread; the hands stay quick and the knuckles hard.":"细钢线织成的轻布缠手；手上仍快，指节却硬。","Light, lively footwork of the Right Guardian Family, created to sustain the multiple angles of the Butterfly Blade Dance: it spends little Stamina on the evasion, changes sides without breaking momentum and quickens the tempo between blows in the Chain.":"右护法世家的轻灵身法，为撑起《蝶舞刀》的多方角度而生：闪避耗体力甚少，换侧而不散其势，连环中两击之间愈见迅疾。","Mount Hua dances like a falling plum blossom: the blow hits the petal and the petal is no longer there. The most evasive dodge among the Rares, costly in Stamina.":"华山身法如落梅之舞：刃触花瓣，花瓣已不在原处。稀有身法中最善闪避者，却极耗体力。","Mount Hua disciple's robe, plum blossoms stitched along the hem.":"华山弟子的长袍，衣缘绣着梅花。","Mount Hua's inner method celebrated for the mountain's sharpest Qi: instead of filling the Dantian or hardening the flesh, it concentrates Qi into a fine edge that cuts the enemy sword in the Clash and shatters the Stance of whoever tries to parry.":"华山心法，以全山最锐之真气著称：不填丹田，不坚筋骨，只将真气凝作一道细锋，于交锋中削断敌剑，令欲招架者架势崩碎。","Mount Hua's restored inner method, made to fuel the Twenty-Four Plum Blossoms Sword in place of the old Taiyi Mysterious Qi: reddish Qi runs plentiful in the Dantian and makes each chained sword blow blossom stronger than the last.":"华山复起的心法，为代旧日「太乙玄气」运转《二十四梅花剑》而作：赤色真气在丹田中沛然流转，连环剑势一招盛过一招。","Mount Hua's signature art, taught to the Sect's disciples: the blade opens into dozens of points like falling plum blossoms, and the opponent cannot tell which is real. Precise, fast and hard to Parry.":"华山招牌武功，授于本门弟子：剑锋绽作数十点，如落梅漫天，敌手难辨孰真。精准、迅疾，难以招架。","Mountain scout kit worn by riders who patrol the Black Pine Pass.":"巡守黑松关的骑手所着山地斥候装。","Multi-hit: 2 blows; each contests the Guard or Dodge, which tire with every blow":"多段：2 击；每一击皆与格挡或闪避相争，二者随每一击渐疲。","Multi-hit: 3 blows; each contests the Guard or Dodge, which tire with every blow":"多段：3 击；每一击皆与格挡或闪避相争，二者随每一击渐疲。","Multi-hit: 5 blows; each contests the Guard or Dodge, which tire with every blow":"多段：5 击；每一击皆与格挡或闪避相争，二者随每一击渐疲。","North Sea Cold Iron links worn under the robe; heavy, but the torso holds.":"北海寒铁环甲，贴身系于袍下；沉重，然躯干可守。","Oilskin-lined brigandine worn by Yangtze ferry wardens to turn rain and blades.":"长江渡卫所着的油布衬里钉甲，可挡风雨，亦挡刀锋。","One of the only two Shaolin fists called Divine Fist: feet planted and a radiant golden fist, loosing Fist Qi in a straight line like a cannon. The fastest in the temple, it alternates light blows that cut off the Dodge with heavy blows that drag the guard; at point-blank range, it sounds like dozens of bells in the chest.":"少林仅有两门号称「神拳」的拳法之一：双足扎地，金拳生辉，拳劲如炮直出。寺中至快者，以截断闪避的轻拳与拖垮格挡的重拳交替施出；贴身之处，胸中如数十钟齐鸣。","Padded band that keeps sweat and stray blows off the brow.":"衬棉额带，隔汗，亦隔零星来击。","Parry. A veil of short cuts before the body: the enemy strike passes through shadows until it hits steel, and whoever attacked loses more Stance.":"招架。身前一阵短促划斩如幕：敌击穿影而过，直至触钢，出手者更失架势。","Parry. Both forearms crossed in front of the face receive the blow and push back: the attacker staggers.":"招架。双护臂交叉于面前接住来击并反推：出手者踉跄。","Parry. Feet planted on the ground and a half-palm raised before the chest: even when the guard gives way, Shaolin's base holds back part of the blow.":"招架。双足扎地，半掌立于胸前：纵使格挡溃散，少林根基仍会卸去部分来力。","Parry. The Sura takes the blow on the arm and the saber at once: even when the guard gives way, it holds back part of the damage.":"招架。修罗以臂与刀同时承击：纵使格挡溃散，仍卸去部分伤害。","Parry. The blade coils around the enemy blow and deflects it outward, like a snake that dodges and already readies the strike.":"招架。剑身缠住敌势向外引开，如蛇避其锋，而反击已蓄。","Parry. The blade crosses in disordered loops before the chest: yields more easily than a clean Taoist guard, but deflects the attacker's angle and pulls more Stance in the clash.":"招架。剑在胸前乱环交叠：比规整的道家守势更易退让，却能引偏对手角度，于交锋中多夺架势。","Parry. The blade spins and fills the air with petals before the chest: the blow gets lost in them and whoever threw it staggers.":"招架。剑旋而起，胸前漫天飞瓣：来击迷失其中，出手者踉跄。","Parry. The blade upright before the chest, as the cadet learns in the courtyard: it holds the blow and steals the lead of the chain.":"招架。剑竖胸前，正是剑徒在院中所学：接住来击，亦夺去连环先手。","Parry. The body turns to stone behind the forearms: even when the guard gives way, the rock holds part of the blow.":"招架。身躯藏在护臂之后，坚如磐石：纵使格挡溃散，石壁仍挡下部分来力。","Parry. The crouched tiger doesn't retreat: the broad saber across the body holds the blow, and even when the guard gives way, the back of the blade holds a good part.":"招架。伏虎不闪不退：阔刀横在身前硬接来势，纵然架势被破，刀背仍能挡下大半。","Parry. The dragon coiled around its own body: the palms receive the blow, and even when the guard gives way, the scales hold a good part.":"招架。盘龙绕身：双掌承接来势，纵然架势被破，鳞甲仍能挡下大半。","Parry. The executioner doesn't dodge: he puts the thick back of the saber in front of the blow and lets it land. Whoever attacked loses more Stance and the lead.":"招架。刽子手不闪不避，只把厚刀背挡在身前任其落下。出手者失架势更多，也丢了先机。","Parry. The fists strike the incoming blow instead of waiting for it: the attacker loses their step and staggers.":"招架。双拳迎击来势，而不等它落下：出手者步法一乱，踉跄后退。","Parry. The sword firm as the sapphire monolith: the enemy blow strikes and bounces back.":"招架。长剑稳如青玉巨碑：敌招撞上便被弹开。","Parry. The weapon's broad hilt before the body: brute force holds the blow like a wall and dampens what gets through.":"招架。阔护手横在身前：以蛮力如墙硬顶，透过去的力道也被卸去大半。","Parry. The wolf curls up with bristling fur and ears pinned back: it absorbs the blow and shakes the Stance of whoever struck.":"招架。狼身蜷缩，鬃毛炸起、双耳紧贴：硬受一击，反将出手者的架势震乱。","Parry: a won Parry steals the lead and takes +50% Stance":"招架：招架得手可夺先机，并获得 +50% 架势","Press: holds the opponent's Stance down 1.5s longer without recovering":"压制：对手架势多被压住 1.5 秒，无法回复","Quilted training robe that softens blows to the torso.":"练功夹袍，能卸去打向躯干的几分力道。","Ranged. Feet planted and three straight discharges of golden Fist Qi that cross the arena like a burst dam, driving craters and pinning the target under pressure. Costs a lot of Qi.":"远程。双足扎稳，连放三道金色拳劲，如决堤横贯全场，砸出坑陷，以势压住目标。耗真气甚巨。","Ranged. The palm looses the whole dragon: the palm's force runs through the air like a roaring dragon and strikes from afar whoever is out of reach, taking the breath of whoever parries it.":"远程。一掌放尽全龙：掌力如龙吟穿空，隔空击中够不着的人，连架住它的人也喘不上气。","Ranged. The roar before the bite: the saber's Blade Qi leaves it as a crimson tiger that crosses the distance and rattles the other's Stance before the five tigers arrive.":"远程。先啸后噬：刀上刀气脱刃化作赤虎，越过距离先震乱对方架势，五虎随后而至。","Regalia of the great sects, won bout by bout by a Sect that reached the final on its feet.":"名门大派的荣耀袍服，由一路力战至决赛的门派一场一场赢来。","Rope-soled river boots that hold firm on slick planks and surging currents.":"麻绳底江靴，湿滑船板与湍流急浪中都站得稳。","Rough hemp strips wound over the knuckles.":"粗麻布条，缠在指节之上。","Saffron temple cowl braided with copper wire to sharpen focus and guard the brow.":"赭黄僧帽，内编铜丝，凝神定志，兼护额角。","Sealed Acupoint: cannot Guard until the seal wears off.":"封穴：封印未解之前无法格挡。","Shamanic ward that blunts Internal Injury before it reaches the meridians.":"巫祝护符，内伤未及经脉便被削去几分。","Shaolin's Muscle-Tendon Changing Classic: instead of filling the Dantian quickly, it changes the tendons and clothes the flesh in a golden aura. Qi grows slowly; the body does not.":"少林《易筋经》：不求速满丹田，而是易筋换骨，以金色佛光裹住血肉。真气增长缓慢，肉身却不然。","Shaolin's fist art, taught in the temple halls: five furies, five punches, each heavier than the last. It reads the other and doesn't let the guard breathe.":"少林寺殿中所授拳法：五怒五拳，一拳重过一拳。能察敌机微，逼得对手连格挡都喘不上气。","Shaolin's lesser elixir: pure, stable Qi, the entry to the Murim gold standard.":"少林下品丹药：真气纯正平稳，是踏入武林正统的入门丹。","Shaolin's supreme elixir: very high stability and almost no tolerance drop-off.":"少林至品丹药：药性极稳，几乎不会产生抗药衰减。","Soft-soled boots for quick footwork.":"软底靴，便于轻快步法。","Stance -10":"架势 -10","Stance -11":"架势 -11","Stance -12":"架势 -12","Stance -4":"架势 -4","Stance -5":"架势 -5","Stance -6":"架势 -6","Stance -7":"架势 -7","Stance -8":"架势 -8","Stance -9":"架势 -9","Steel wrist guards (護腕) that take the blade on the forearm, again and again.":"钢制护腕（護腕），以臂骨硬接刀锋，一次又一次。","Steel-plated fighting gloves like those of Gwak Kyung, the Heavy Handed Tiger Tamer of the Hao Sect.":"镶钢斗拳套，仿郝家「重手伏虎」郭京所用。","Steps as fluid as drifting clouds: they quicken the cadence of blows and slip under heavy cuts.":"步法如行云流转：加快出手节奏，也能从沉重刀势下溜过。","Stun 0.35s":"眩晕 0.35s","Stun 0.3s":"眩晕 0.3s","Stun 0.45s":"眩晕 0.45s","Sword art of the Heavenly Demon Divine Cult used by Suh Deng: the blade never arrives from the same angle, changes direction mid-blow like a snake and bites where the guard is not.":"天魔教剑法，徐登所使：剑锋从不走同一角度，出招半途如蛇改向，专咬格挡不到的缝隙。","The 1.2-metre greatsword Go Eun-Jae of the Blood Cult carried on his back, forged anew in cold iron.":"血教高恩宰背负的 1.2 米巨剑，以寒铁重铸。","The Beggar Sect's sacred legacy, taught only to whoever will inherit the leadership: eighteen palms of crushing close-range force, each one a descending dragon. It fools no one; it pierces the guard and the body behind it.":"丐帮镇帮绝学，只传将继任帮主之人：十八掌贴身摧力，掌掌如龙下坠。此艺不玩虚招——它洞穿格挡，连格挡后的人一并打穿。","The Black Pine Chief falls. His informant, who knows every river, prefers to serve the victor: the Murim's rumors now reach you. On the Chief's belt hangs a gold seal engraved with an eye: the road is open, but the money came down the river.":"黑松寨主倒下。他那条熟知天下水路的线人，宁愿事奉胜者：武林的风声如今都传进你耳中。寨主腰间挂着一枚刻眼的金印：路已通了，银子却是顺流下来的。","The Blade Clan's saber art, kept on the 5th floor of the Precious Library and rival to the Butterfly Blade Dance: the blade cuts from its own shadow, and whoever dodges or parries finds only its phantom.":"刀门刀法，藏于珍宝阁五层，与「蝶影刀舞」并称：刀从自己的影子里削出，闪避或招架的人只寻得那道虚影。","The Blood Cult speeds the blood until the body moves in a red blur. It dodges and comes back cutting, heart racing.":"血教催血之法，血行疾至极处，身如一缕红影。闪身避开，随即回刀再斩，心跳如鼓。","The Ferrymaster talks before he falls: the orders came from an abandoned shrine in the mountains, from people who wear the colors of the great sects.":"渡夫未死先招：令是从山中一座废祠传来的，传令的人穿着各大门派的衣色。","The Golden Eye Commander falls. The captives of the pit follow you down the mountain, and the Sect no great name would recognize now has a name in the Murim. The golden eyes now know who you are.":"金瞳统领倒下。矿坑里的囚徒随你下山，那个名门不屑一顾的门派，如今在武林中有了名号。金瞳的人，现在知道你是谁了。","The Heaven-Earth Society's best Heavenly Vein movement art, and incomplete: the Sun advances, the Moon retreats. They say that, finished, it would dominate the world in a step; unfinished, it is already too fast.":"天地会最上乘的天脉身法，且是残篇：日进月退。人说此功若得全，一步可镇天下；如今残缺，也已快得骇人。","The Murim Alliance opens the Wulin City tournament to any Sect that reaches the final on its feet. For those without a lineage it is the only door: whoever wins here earns a name. Pyo Gang warns that the Shadow Clan was paid to keep you from the final, and no one can say by whom.":"武林盟开武林城比武，凡能站着进决赛的门派皆可入场。对无门无派之人，这是唯一的门：在此胜出者，便得一名。表强提醒，影门受人钱财，要阻你进决赛，出钱者无人说得清。","The Yang Qi of the Lee family of the Heaven-Earth Society: it burns until the hair turns red. The incomplete version burned the practitioner from within; this is the corrected one, and the flame grows with every blow you chain.":"天地会李家的阳真气：焚至极处，发亦转赤。残篇版本自内焚身；此为订正之本，连招越顺，火势越盛。","The archived swordsmanship that a declining Mount Hua mistakenly adopted as its peak after the war with the Demonic Cult: tangled, obscure movements, with neither petals nor Taoist simplicity. Each isolated blow is weak and tiring, but the confusing sequence entangles whoever tries to read the blade.":"华山衰落后误奉为镇派绝艺的旧档剑法，得自与魔教一战之后：招式纠缠晦暗，既无花瓣之姿，也无道家的清简。单看每一剑都软弱耗力，可那乱中藏序的连势，会把想读剑的人一并缠死。","The cold iron heirloom of the Right Guardian Family of the Cult: light, and almost impossible to break.":"魔教右护法家传的寒铁之物：轻，且坚不可折。","The curved steel saber of the Goryeo soldier, made to be carried through a whole campaign.":"高丽军士的弯钢刀，为随军转战千里而铸。","The fighting way of Go Hong, the Mad Bull Blade, chief of the Daebyeol Fortress: a wide-bladed saber driven by unmatched physical strength. Slow and not very agile, but in his hand the simplest blow weighs like the world's supreme technique.":"大伐堡堡主、「狂牛刀」高洪的武路：阔刃大刀，全凭一身无匹膂力。出手迟缓，身法不灵，可那最朴拙的一刀落在他手里，重如天下第一等绝学。","The fist art of the Ten Thousand People Clan's braves: a series of five blows that add up until they burst inside the opponent like rock cracked by gunpowder. Heavy; it doesn't ask the guard's leave.":"万人帮壮士的拳法：五拳递进，层层累势，最后在对手体内炸开，如火药裂石。拳沉；它不问格挡肯不肯。","The fist the Demonic Academy teaches alongside the Demonic Cadet Sword, so a cadet who lost his sword doesn't die for it: straight punch, hook to the ribs and crossed forearms. Simple, heavy, it tires whoever takes the beating.":"魔教学院与「魔卒剑」并授的拳法，为的是失了剑的弟子不必因此送命：直拳、勾肋、双臂交格。简而沉，挨打的人先累。","The money trail leads to Old Ferry Town, where mercenaries seized the ferry and charge a toll on anyone carrying herbs and iron. At the port wait the collectors of the orthodox sect who sold your alchemist to the gang: his debt is now yours.":"银钱的踪迹指向旧渡镇：佣兵夺了渡口，凡携药与铁者皆要纳钱。港边等着的是名门正派收租的人，他们把你的丹师卖给了那伙人：他的债，如今算你的。","The saber of the Blade God Six Martial Clan, the heaviest of the six clans: five tigers that break down the door, one after another, until the guard gives. It fools no one; it doesn't need to.":"刀神六大门派中最沉一路的刀法：五虎破门，一虎接一虎，直到格挡自溃。它不玩虚；也不必玩。","The saber of the Cult's Punishment Hall executioners: top-down blows that ask no leave and never turn back. Every cut is meant to end the fight.":"魔教刑堂行刑人的刀：自上而落的斩击，不问不允，从不回头。每一刀都为终结此战。","The saber of the Ten Thousand People Clan's army, whose warriors enter the fight as Sura in a rage: the more they bleed, the deeper they cut. Breaks guards and does not know how to retreat.":"万人帮军中的刀法，其武士如修罗带怒入阵：血流得越多，刀落得越深。专破格挡，不知退字。","The sword of the Demonic Academy's first floor: the blows every Cult cadet repeats until his hands bleed before the first exam. Simple, cheap and with no secret.":"魔教学院第一层的剑法：魔教弟子在初考之前，练到双手见血也要重复的招式。简、省力，毫无秘密。","Treats a Deep wound, or brings a Shattered one back to Deep, at the Infirmary.":"在医馆治疗重伤，或将濒碎之伤救回重伤。","Ultimate. A thousand shadows of the same cut around the opponent, only one of them steel: left Exposed, they cannot tell where to Dodge or answer, and whoever is hit is left a moment in Stun, not knowing which to look at.":"绝学。同一刀斩出千道残影，围住对手，其中只有一道是真钢：被逼露破绽者，分不清该往哪闪、往哪挡，中刀者一时眩晕，不知该看哪一道。","Ultimate. Mount Hua's twenty-four movements in a single opening: the blade opens into petals of Sword Qi that fall in a rain of cuts, from one side and the other, on whoever was left exposed. The Guard tires with each blossom, and those that get through leave Qi trapped inside, as Internal Injury.":"绝学。华山二十四式并作一个起手：剑锋绽成剑气花瓣，化作一阵刀雨，自两侧洒落在露出破绽之人身上。每开一朵，格挡便多耗一分；漏进来的，把真气留在体内，积成内伤。","Ultimate. The whole weight of the monolith behind a single thrust: the opponent is left Exposed, with no room to Dodge or answer, and whatever Parry they raise breaks under it.":"绝学。整座巨岩之重压于一点刺上：对手立时露出破绽，既无处闪避，也无从还手，举起多厚的招架都要在此一刺下崩断。","Wanderer's woven hat; its wide brim hides the eyes and deflects strikes to the head.":"游侠的编织斗笠；宽檐遮住双眼，也能挡开落向头部的攻击。","What the Sword Demon rebuilt from the monolith's marks without Cheon Ma's breathing, taught to the Lords of the Cheon Family since the 7th: the shadow of the Sword Force, above the True Demon Sword and below the original.":"剑魔从巨岩刻痕中重铸、却缺了天魔吐纳之法的剑艺，自第七代起传于天家诸主：剑势之影，位在「真魔剑」之上，原本之下。","Whoever parries loses 4 Stamina":"招架者损失 4 体力","Whoever parries loses 5 Stamina":"招架者损失 5 体力","Whoever parries loses 6 Stamina":"招架者损失 6 体力","Whoever parries loses 8 Stamina":"招架者损失 8 体力","With the Alliance on your heels, only the North is far enough: the snow road that climbs from Hebei to the ice of the North Sea Ice Palace. Namgung Ha-rin comes after you to arrest you in her uncle's name. Pyo Gang swears that whoever paid for the accusation went down the same river.":"武林盟紧追在后，唯北方足够远：那条自河北攀上北海冰宫冰雪的雪路。南宫河琳奉舅父之名一路追捕。表强断言，出钱买下那纸告发的人，也是顺着同一条河下去的。","With your savings from the road you bought a ruined hall in the foothills of Black Pine Pass; only the old physician who tended the place remained. A Sect grows with masters, and the road that would bring them is shut by the Black Pine Chief's bandits. Someone is paying to keep it that way.":"你以行路所积，买下黑松关山脚一座破败堂口；只剩当年看顾此地的老医者还在。门派靠师父壮大，而能引来师父的路，被黑松寨主的匪众堵死。有人正出钱，要它一直堵着。","Wraps of Heavenly Silkworm silk, thin as mist yet no blade marks them; the fists never tire inside them.":"天蚕丝缠布，薄如雾而刀不留痕；裹在其中，拳脚久战不疲。","Wudang's fundamental inner method, held to be one of the most stable under heaven: it balances Yin and Yang in the Dantian without haste, protects the meridians from internal damage and steadies the still mind to parry, read the blow and break the Stance of the attacker.":"武当根本内功，世称天下至稳之一：于丹田缓缓调匀阴阳，护住经脉不受内伤，并稳住那颗静心——用以招架、读招，破去攻者架势。","You win the final, and the nameless Sect takes the podium among the great sects. That same night, an Alliance Elder is found dead with a technique of your Sect in his chest. Elder Namgung Cheol-u points at you, and the whole Alliance sets out to hunt you. The only open road leads North.":"你赢下决赛，那个无名门派在大派之间登上了高台。当夜，一位武林盟长老被发现死在房中，胸口留着你门派的心法痕迹。南宫哲宇长老指认了你，整座武林盟倾巢追来。唯一还开着的路，通向北。","Doors sealed, only water and rice through the crack. While you are away from the game, the hero meditates: Internal Energy, Strength, Agility, Stamina and the Mastery of the equipped Cultivation Technique and Martial Arts every hour, up to":"大门紧闭，只从门缝递入清水与米食。你离开游戏期间，侠客照常打坐：每小时提升内力、力量、身法、体力，以及所修心法与武功的熟练度，上限","Opens the chain from afar or continues it, wearing down the Stance until the Finisher opens. From Mastery 3, the blow that opens the chain gets an edge in the Clash.":"远程起手或续接连招，磨削对方架势，直至终结技可出。熟练度 3 起，起手那一击在交锋中占优。","Answers a deflection while already leading the chain, or clashes the blade against the incoming blow (Clash). From Mastery 12, the reversal strikes with full force.":"在已握主动时回应对方的拨挡，或以刀锋迎上攻来的一击（交锋）。熟练度 12 起，反手回击全力施为。","Hold to open the band and release to close it. Keep the Qi line inside the band; opening the band far past the Qi strains the meridians and causes Qi Deviation.":"按住即张开环带，松开则收拢。务使真气线留在环带之内；环带张得远超真气所及，便会牵伤经脉，走火入魔。","The Dantian already overflows: this Cultivation Technique holds no more Qi. Switch techniques or break through the Realm for seclusion to pay off again.":"丹田已盈满：此心法再纳不下真气。另换一门心法，或突破境界，闭关方再有进益。","Ranged technique: fires from afar, between chains, and does not join a combo. It can only be parried or dodged; it cannot be answered with a Counter.":"远程心法：自远处发出，可穿插于连招之间，不计入连招。只可招架或闪避，不可用反击回应。","Only lands on a target that is open (Stance Break or Stun); from Mastery 6, also once its Stance drops to a quarter. Heavy blow that ends the chain.":"仅能命中露出破绽的目标（破防或眩晕）；熟练度 6 起，对方架势降至四分之一时亦可命中。收束连招的重击。","The art's Parry. If it works, it negates the blow and takes Stance from the attacker; from Mastery 9, it also steals the lead and takes more Stance.":"此武功的招架。招架得手则卸去来招，并削去对方架势；熟练度 9 起，还能夺得主动，削去更多架势。","The Secret art's ultimate blow. Fits at any point of the chain and leaves the target Exposed: no Dodge or Counter, only a ready Parry holds.":"秘传武功的至强一击。可接在连招任何一段之后，令目标门户大开：无从闪避或反击，唯有蓄势已成的招架能挡。","Grows with what the art does in a fight: every Form cast, every hit, every Parry and Counter. An idle technique learns nothing.":"随此武功在战中的作为而长：每一招出手、每一次命中、每一次招架与反击。闲置不用的心法，一无所长。","In ruins. No master tends this place yet: follow the Main Questline, and whoever you bring from the road raises this work.":"已成废墟。尚无师父打理此处：循主线前行，自路上带回的人会重建这一营造。","The run stopped midway: continue resumes where you are; ending it returns to the Sect with what you already earned.":"此程中途停下：继续可从当前处接着走；结束则带着已得之物返回门派。","Last Stand: with the torso nearly spent, the fight-to-the-last passive raises damage and Clash while it bleeds.":"背水一战：躯干将近耗尽时，死战到底的被动会提升伤害与交锋，直至血尽为止。","The Stance broke: cannot attack or react until it steadies, takes more damage and is open to the Finisher.":"破防：架势稳住之前不可出手或应变，所受伤害更高，且可被终结技收招。","Your sect is in ruins. Win on the road to bring masters home; each master rebuilds a work.":"你的门派已成废墟。在路上取胜，把师父请回山门；一位师父重建一处营造。","Stunned: cannot attack or react until it passes, and is open to the Finisher.":"眩晕：眩晕解除前不可出手或应变，且可被终结技收招。","A cultivation pill is required to circulate Qi. Buy one at the Alchemy Hall.":"须服修炼丹药方可运转真气。可到丹房购取。","Hoist the courtyard millstone to forge striking power and guard strength.":"举起院中石磨，锤炼出手之力与守御之功。","Cross the plum-blossom stakes to sharpen cadence, reflex, and evasion.":"踏过梅花桩，磨砺出手节奏、反应与闪避。","The hero is on the road: come back from the expedition before the 閉關.":"侠客尚在外行走：须待远征归来，方可闭关。","Body below the requirement: the weapon performs worse, down to half.":"体魄低于所需：兵器威势折损，最多只剩一半。","Daily reward pays your tier at 00:00 UTC. Season pays at week's end.":"每日奖励按你所在段位于 UTC 00:00 发放。赛季奖励于周末结算。","Halves one pill's accumulated tolerance so it absorbs better again.":"使某枚丹药累积的耐受减半，从而再度吸收得更透。","Failing costs 10% of your Qi and worsens the wound by one degree.":"失败将耗去 10% 真气，并使伤势加重一等。","h of silence. The Qi settled in the Dantian like still water.”":"小时的静默。真气沉入丹田，静如止水。”","1 entry per week · 3 rounds with breath restored between bouts":"每周 1 次 · 3 回合，回合之间调息复原","learn a higher-grade Cultivation Technique to gather more Qi.":"修习更高阶的心法，以聚更多真气。","Bonuses shown at Mastery 10; below that they are worth less.":"加成为熟练度 10 时的数值；低于此则相应减弱。","Hold the low Ma-bu stance to expand HP and stamina reserves.":"扎稳低马步，扩充气血与体力储备。","\" attribute exists among all geometries, or in none of them.":"\" 属性须在所有几何体上皆存在，或皆不存在。","Quaternion: .setFromEuler() encountered an unknown order: ":"Quaternion：.setFromEuler() 遇到未知的旋转顺序：","Object3D.add: object can't be added as a child of itself.":"Object3D.add：对象不可作为自身的子对象添加。","Wounded inside: loses HP in ticks while the injury lasts.":"内伤：伤势未愈期间，气血随每跳递减。","← Back: the duel is already decided, watch until the end":"← 返回：此场对决已成定局，看到最后吧","Object3D.add: object not an instance of THREE.Object3D.":"Object3D.add：对象并非 THREE.Object3D 的实例。","WARNING: Multiple instances of Three.js being imported.":"警告：Three.js 被重复导入多个实例。","Username only accepts letters, numbers, _ and period.":"用户名只接受字母、数字、_ 与句点。","Scaling · how much each attribute lifts the whole art":"加成 · 各项属性对整套武功的提升幅度","Seal the doors? No road or Qi Circulation for up to":"封门闭关？其间不可出行，亦不可运转真气，最长","break through to the next Realm to gather more Qi.":"突破至下一境界，以聚更多真气。","Last season's top fighter per Realm below Master.":"上赛季绝顶以下各境界的最强武者。","First win of the day already paid: back tomorrow.":"今日首胜已发放：明日再来。","Anonymous users cannot sign in again anonymously":"匿名用户不可再次以匿名身份登录","Affinity · full at the minimum, up to +20% above":"亲和 · 最低时即满值，最高可至 +20%","h. No road and no Qi Circulation while it lasts.":"小时。其间不可出行，亦不可运转真气。","Prizes are sent to your Mailbox after your run.":"奖励将在此程结束后寄至你的信箱。"," · Space / Enter or tap Strike on the gold mark":" · 空格 / 回车，或点按金色印记处的「出手」","Username is already taken. Please try another.":"用户名已被占用，请换一个。","@@toPrimitive must return a primitive value.":"@@toPrimitive 必须返回原始值。"," · a won dodge advances your next action by ":" · 闪避成功可使你的下一次行动提前 "," of the time the Qi holds outside the band":"，占真气在环带外所持时间的","Email was not generated in a valid format":"邮箱生成格式无效","The Murim ranking opens at Arena Hall Lv.":"武林排名开启所需比武堂等级","Failed to delete anonymous user sessions":"删除匿名用户会话失败","The training Qi settles into the body...":"修炼的真气缓缓沉入体内……","Full: time past the cap does not count.":"满：超出上限的时间不计。","per training, with all the Qi retained":"每次修炼，真气全数保留","Password must be 8 to 128 characters.":"密码须为 8 到 128 个字符。","Training Yard, to restore body drills":"演武场，用以恢复体魄演练","Deleting anonymous users is disabled":"删除匿名用户已停用","Could not finish the Qi Circulation.":"未能完成真气周天。","Could not start the Qi Circulation.":"未能启引真气周天。","Could not claim the ranking reward.":"未能领取排名奖励。","Open character: gear and techniques":"打开角色：装备与心法","The doors of the Closed Room open.":"闭关室的门开了。","Combat XP only comes from fights:":"战意只由实战而来：","No technique matches this filter.":"没有心法符合此筛选。","No opponents in reach right now.":"此刻近处并无对手。","Failed to delete anonymous user":"删除匿名用户失败","That username is already taken.":"该用户名已被占用。","Could not create the character.":"未能创建角色。","Could not hasten the seclusion.":"未能加速闭关。","% Qi on the next Qi Circulation":"% 真气（下次行气）","No pill tolerance built up yet.":"尚未积累丹药耐受。","Could not drink the decoction.":"未能饮下汤药。","Tap to see what Mastery gives.":"点按查看熟练度收益。","No fetch implementation found":"未找到 fetch 实现","Could not access the account.":"未能登入账号。","Could not complete the drill.":"未能完成演练。","Could not open the Meridians.":"未能打通经脉。","Invalid username or password":"用户名或密码有误","No connection to the server.":"与服务器断开了连接。","Could not hasten the charge.":"未能加速蓄劲。","Could not perform the Purge.":"未能施展涤荡。","That bout cannot be watched.":"此战不可观看。","Joins the Sect and opens the":"加入门派，开启","Display username is invalid":"显示用户名无效","Could not finish the works.":"未能完成营造。","Username cannot be updated":"用户名不可更改","Could not start the works.":"未能开启营造。","Could not open the letter.":"未能打开信函。","Could not heal the wound.":"未能治好伤势。","Could not start the duel.":"未能开始对决。","Could not take the stage.":"未能登台。","Could not buy the manual.":"未能购入秘籍。","Mastery XP of this weapon":"此兵器的熟练度经验","of body in the next fight":"下场战斗中的体魄","Choose the starting fight":"选择首场战斗","Could not create session":"未能创建会话","% Qi on next circulation":"% 内力（下次行气）","Could not buy the pill.":"未能购入丹药。"," keyframe track named ":" 名为 的关键帧轨道 ","Failed to create user":"创建用户失败","User is not anonymous":"该用户并非匿名","Username is too short":"用户名太短","Username is too long":"用户名太长","Lift on the breath":"随呼吸起落","Step on the mark":"踏在标记上"," on its own in":" 单独处于 ","Common":"普通","Rare":"稀有","Epic":"史诗","Legendary":"传说","Basic":"基础","Secret":"秘传","Advanced":"高级","Orthodox":"正统","Unorthodox":"邪道","Independent":"独行","Demonic":"魔道","Neutral":"中立","Vermilion":"朱","Jade":"玉","Plum":"梅","Gold":"金","Ink":"墨","Sword Mastery":"剑法熟练","Blade Mastery":"刀法熟练","Unarmed Mastery":"徒手熟练","Infirmary Physician":"医馆医师","Alchemist Elder":"丹房长老","Library Keeper":"藏经阁执事","Senior Brother":"师兄","Yard Instructor":"演武场教习","Martial Instructor":"武道教习","Nameless Master":"无名师父","Physician Yoon":"尹医师","Instructor Baek":"白教习","Elder Seo":"徐长老","Kwon Tae-sik":"权泰植","Hwang Do-sa":"黄道士","Mu-yeong":"武英","Sect Leader":"掌门","Compound overview":"驻地总览","Memorial Tablet":"灵位","Contact Sheet":"动作摘要","Animation Lab Gallery":"动作实验馆","Jump all to step:":"跳至步骤：","Slow-Mo:":"慢放：","Pause All":"全部暂停","Play All":"全部播放","Show Video":"显示演示","Hide Error":"收起报错","Show Error":"展开报错","Close (Esc)":"关闭（Esc）","Last Words":"遗言","Resync":"重新同步","Prev":"上一页","Next":"下一页","← Prev":"← 上一页","Next →":"下一页 →","Pause":"暂停","Speed":"速度","Location":"位置","Match":"对局","Idle":"待机","Hit":"命中","Show":"显示","Walk Forward":"前行","Dash Step-In":"突进","Step Back":"后撤","Full Kata":"整套招式","Qi Clash":"真气对拼","Multi-hit":"多段","Thrust":"刺","Pounce":"扑","Crush":"砸","Slash":"斩","Feint":"虚招","Bite Lunge":"咬扑","Claw Rake":"爪掠","Stagger":"踉跄","Knockback":"击退","Heavy Hit Taken: Stagger & Knockback":"受重击：踉跄与击退","Victory Pose & Defeat State":"胜利姿态与败北状态","On the Edge of Death":"生死一线","The End of the Art":"武之尽头","The Sky Above the Sky":"天外有天","Thousand Paths":"千条路","Two Swords Still":"双剑静止","Blade Meets Blade":"刃刃相交","Finish a fight in a draw.":"以平局结束一场战斗。","If your blade met another's, perhaps the answer would be reflected.":"若你的兵刃与另一柄相交，答案或许会映照出来。","Whoever has never stood one step from the end does not know where the path begins.":"从未站到尽头一步之外的人，不知路自何处起。","Commanding downward cleaves punctuated by pressurized holds and devastating demonic arcs.":"自上而下的压制劈砍，间以凝滞的蓄劲与霸道的魔气弧斩。","Deep horse-stance weight transfers driving explosive open-palm shockwaves.":"深扎马步的重心转换，催出爆裂的开掌气浪。","Ferocious wide-arc saber momentum chaining heavy diagonal cuts.":"凶悍的大弧刀势，连缀成沉重的斜劈。","Healthy":"无恙","Abandoned":"废弃","Open Meridians":"打通经脉","Cure shop":"疗伤","Recovery Elixir":"回元散","No wound: the next fight starts with a whole body.":"无伤：下一战将以完好之身开始。","Every":"每","Fighting Stance":"架势","01 Stance":"01 架势","02 Walk":"02 行走","03 Dash":"03 冲刺","04 Opener Hit":"04 起手命中","05 Feint Hit":"05 虚招命中","06 Storm Flurry":"06 暴风连打","07 Head Return":"07 收势","08 Qi Release":"08 真气外放","09 Parry Clash":"09 招架交锋","10 Dodge Slip":"10 闪避侧移","11 Stagger":"11 踉跄","12 Finisher Impact":"12 终结技命中","13 Dantian Collapse":"13 丹田崩坏","14 Victory & KO":"14 胜利与击倒","1. Fighting Stance":"1. 架势","2. Walk & Step Back":"2. 行走与后撤","3. Dash-In":"3. 突进","4. Full Kata & Hits":"4. 全套招式与命中","5. Parry & Dodge":"5. 招架与闪避","6. Heavy Hit Stagger":"6. 重击踉跄","7. Finisher & Dantian KO":"7. 终结技与丹田受创","8. Victory & Defeat":"8. 胜利与败北","Abandoned hall":"废弃的堂口","Elixir":"灵药","Decoction":"汤药","Equip":"装备","Equipped":"已装备","Remove":"卸下","Nothing for this slot yet.":"此栏位暂无物品。","The needles open the Meridians and steady the Qi flow until your next circulation.":"银针开通经脉，稳住真气流转，直到下一次行气。","Qi on next Qi Circulation":"下次行气时真气","% Qi on next Qi Circulation":"% 下次行气时真气","Attack":"攻击","Defense":"防御","Increased attack speed":"攻速提升","thrust":"刺","combo":"连招","slash":"斩","parry":"招架","finisher":"终结","feint":"虚招","counter":"反击","ultimate":"绝招","multi-hit":"多段","crush":"砸击","qi-projectile":"真气弹","release":"释放","third-rate":"三流","second-rate":"二流","first-rate":"一流","supreme-master":"超绝顶","Measured opening thrust, twin feint-and-screen flicks, a beat of stillness before the seven-cut storm, returning tip, held qi scatter, twenty-four blossom barrage, and stomping flare burst.":"起手量距突刺，两次虚引与遮眼的轻挑，七连斩风暴前的静默一拍，收锋回位，压下的真气四散，二十四朵花雨齐落，最后一记蹬地爆气。","Execution: its Forms on an open target":"处决：对露出空门的目标连出招式","Flow: its Forms per Form landed before":"流畅：前一招命中后接连下一招","Fury: its Forms as the torso empties":"怒意：躯干空虚时祭出招式","Chain and retreat tempo":"连击与后撤的节奏","7th Form: Scattering Plum Qi":"第七招：散梅真气","slow, quick-quick, pause, flurry, sweep, hold-release, barrage, stomp-finisher":"缓，快快，顿，连打，横扫，蓄劲释放，弹幕，蹬地终结","heavy, pause, heavy-surge, relentless-chain, cataclysm-finisher":"沉重，顿，重潮，不止连斩，天崩终结","grounded-press, pause, twin-palm, rising-dragon, earth-shatter":"沉压，顿，双掌，升龙，碎地","chop, quick-rend, whirl, relentless-cleave, sura-finisher":"劈，快撕，旋斩，不止斩，修罗终结","4th Form: Flare Burst Finisher -> Dantian KO":"第四招：爆花终结 → 丹田受创","Opponent Counter -> Block / Parry":"对手反击 → 格挡 / 招架","Opponent Thrust -> Dodge":"对手突刺 → 闪避","v09 — Unified Murim Master":"v09 — 一统武林宗师","Animation Lab":"动作实验","Swift: Clash of its Forms when answered":"迅捷：被应招时，其招式的交锋更强","Pressure: Stance damage of its Forms":"压制：其招式造成的架势伤害","Rooted: Clash of its Guard and Counter":"沉稳：格挡与反击的交锋更强","Reduced Qi cost":"真气消耗降低","Reduced Stamina cost":"体力消耗降低","Max HP":"气血上限","Increased Armour":"护甲提升","Increased damage":"伤害提升","Damage per Form landed in the chain":"连招中每命中一招的伤害","After a Finisher lands: +6% Qi":"终结技命中后：真气 +6%","After breaking the foe's Stance: +8% Stamina":"击破对手架势后：体力 +8%","Internal Injury resist":"内伤抗性","Clash (sword)":"交锋（剑）","Evasion":"闪避","Lifesteal":"吸血","strength":"力量","agility":"身法","Guard torso":"格挡（躯干）","Guard head":"格挡（头部）","Guard legs":"格挡（护腿）","Guard arms":"格挡（护臂）","After a Finisher lands: 20% more speed for 3s":"终结技命中后：速度提升 20%，持续 3 秒","After a Dodge: 25% more Dodge power for 3s":"闪避后：闪避强度提升 25%，持续 3 秒","After breaking the foe's Stance: 25% more damage on the next 2 Forms":"击破对手架势后：接下来 2 招伤害提升 25%","After a Dodge: 25% more damage on the next Form":"闪避后：下一招伤害提升 25%","After a Dodge: +8% Stamina":"闪避后：体力 +8%","After a Finisher lands: 30% more Stance damage on the next 2 Forms":"终结技命中后：接下来 2 招架势伤害提升 30%","Settings":"设置","Audio":"音频","Music":"音乐","Effects":"音效","On":"开","Off":"关","Account":"账号","Save account":"保存账号","Playing as a guest: your progress lives in this browser. Save it with a username and password to play anywhere.":"当前为访客：进度只存在这台浏览器里。用用户名与密码保存，才能在任何设备上接着玩。","Carrier Pigeon":"信鸽","Carrier Pigeon: Sect letters":"信鸽：门派信件","No pigeon has landed at the Sect yet.":"还没有信鸽落在门派里。","Acupuncture opens at Infirmary Lv.1.":"针灸在医馆 Lv.1 开放。","Acupuncture opens at Infirmary Lv.2.":"针灸在医馆 Lv.2 开放。","Acupuncture opens at Infirmary Lv.3.":"针灸在医馆 Lv.3 开放。","Acupuncture opens at Infirmary Lv.4.":"针灸在医馆 Lv.4 开放。","Acupuncture opens at Infirmary Lv.5.":"针灸在医馆 Lv.5 开放。","4h":"4 小时","1h":"1 小时","2h":"2 小时","6h":"6 小时","12h":"12 小时","24h":"24 小时","Sect works":"门派营造","In ruins · no master":"已成废墟 · 尚无师父","Pills and purge":"炼丹与清毒","Technique index":"心法目录","Qi Circulation in progress":"行气中","Qi Circulation · Seclusion":"行气 · 闭关","Your Realm's challengers beaten":"本境界挑战者已击败","No wound":"无伤","Ready":"就绪","Craft":"工艺","Level":"等级","Works: Sect":"营造：门派","Close":"关闭","Open":"打开","Locked":"未开放","Upgrading":"升级中","Sealed":"封闭","Built":"已建成","Light":"轻伤","Severe":"重伤","Critical":"濒死","Deep":"深伤","Grave":"危伤","Moderate":"中伤","Grazed":"擦伤","Wound":"伤势","Steady":"稳固","steady":"稳","Staggering":"踉跄","staggering":"踉跄","Wounded":"受伤","wounded":"受伤","Fallen":"倒地","fallen":"倒地","Stunned":"眩晕","stunned":"眩晕","Exposed":"破绽","exposed":"破绽","Broken":"已破","broken":"已破","Bleed":"流血","bleed":"流血","Fight status":"战斗状态","Fight Status":"战斗状态","FIGHT STATUS":"战斗状态","Back":"返回","← Back":"← 返回","← BACK":"← 返回","Sound":"音效","SOUND":"音效","Defeat":"败北","DEFEAT":"败北","Victory":"胜利","VICTORY":"胜利","New Master":"新师父","NEW MASTER":"新师父","Received":"获得","RECEIVED":"获得","Enlightenment":"顿悟","ENLIGHTENMENT":"顿悟","XP":"经验","Retry":"重试","RETRY":"重试","Retry (from start)":"重试（从头开始）","RETRY (FROM START)":"重试（从头开始）","Retry (current node)":"重试（当前节点）","RETRY (CURRENT NODE)":"重试（当前节点）","View history":"查看历史","VIEW HISTORY":"查看历史","Heal (infirmary)":"疗伤（医馆）","HEAL (INFIRMARY)":"疗伤（医馆）","Heal":"疗伤","HEAL":"疗伤","Return":"返回","Qi":"真气","x":"×","X":"×","BLEED":"流血","WOUND":"伤势","BURN":"灼烧","POISON":"中毒","STUN":"眩晕","EXPOSED":"破绽","BROKEN":"已破","STANCE":"架势","GUARD":"格挡","DODGE":"闪避","PARRY":"招架","COUNTER":"反击","CLASH":"交锋","FINISHER":"终结技","STEADY":"稳固","FALLEN":"倒地","STAGGERING":"踉跄","WOUNDED":"受伤","STANCE BREAK":"破防","QI":"真气","再 RETRY (FROM START)":"再次 重试（从头）","再 RETRY (CURRENT NODE)":"再次 重试（当前节点）","再 Retry (from start)":"再次 重试（从头）","再 Retry (current node)":"再次 重试（当前节点）","5 skills":"5 项武功","skills":"项武功","skill":"项武功","Chill":"寒气","Burn":"灼烧","Sealed Acupoint":"封穴","Illusion":"幻惑","Internal Injury":"内伤","Fury":"怒意","Parried":"已招架","Dodged":"已闪避","Countered":"已反击","Traded blows":"互交一招","Release":"释放","Trade":"交招","Graze":"擦过","chill":"寒气","seal":"封穴","illusion":"幻象","injured":"内伤","fury":"怒意","Head KO":"头部重创","Torso KO":"躯干重创","Limb KO":"肢体重创","· Head KO":"· 头部重创","· Torso KO":"· 躯干重创","· Limb KO":"· 肢体重创","Limb":"肢体","Heal the wound at the Infirmary":"去医馆疗伤","Wound Shattered: the hero cannot fight":"伤势崩坏：侠客已无法再战","Shattered Wound":"崩坏之伤","Shattered":"崩坏","Incapacitated":"无法行动","Deep Wound":"深伤","Severe Wound":"重伤","Light Wound":"轻伤","Critical Wound":"濒死之伤","Recovering":"疗伤中","Cultivating Qi":"行气修炼","Drilling Body":"淬炼体魄","On Expedition":"出征在外","Incapacitated: the hero cannot fight":"无法行动：侠客已无法再战","Train in the closed room":"在闭关室修炼","TRAIN IN THE CLOSED ROOM":"在闭关室修炼","1 pill ready to circulate":"有 1 枚丹药可行气","Heal now":"立即疗伤","HEAL NOW":"立即疗伤","Unfit for combat":"无法作战","Turns into":"可自愈为","on its own in":"，约需","Qi Deviation":"走火入魔","Training complete":"修炼完成","Music and effects":"音乐与音效","MUSIC AND EFFECTS":"音乐与音效","Circulate · Circular":"行气 · 循环","CIRCULATE · CIRCULAR":"行气 · 循环","Combat XP":"战意经验","COMBAT XP":"战意经验","Qi Circulation":"行气","In inventory":"行囊中","Safe circulations left (no Qi Deviation):":"可安全行气次数（不会走火入魔）：","PILL":"丹药","Pill":"丹药","Enter seclusion":"进入闭关","ENTER SECLUSION":"进入闭关","Seclusion":"闭关","Breakthrough":"突破","Take the stage":"登台","再 重试（从头）":"再次 重试（从头）","再 重试（当前节点）":"再次 重试（当前节点）","再 重试（从头）/重试（当前节点）":"再次 重试","qi":"真气","absorption":"吸收","Absorption":"吸收","years":"年","Stone Lift":"举石","STONE LIFT":"举石","Plum Post Footwork":"梅花桩步法","PLUM POST FOOTWORK":"梅花桩步法","Horse Stance Breathing":"马步调息","HORSE STANCE BREATHING":"马步调息","Sink and hold":"沉身不动","Perfect":"完美","PERFECT":"完美","Good":"良好","GOOD":"良好","Miss":"失手","MISS":"失手","START":"开始","Start":"开始","Cancel":"取消","CANCEL":"取消","Hold":"按住","HOLD":"按住","Finish":"完成","FINISH":"完成","Continue":"继续","CONTINUE":"继续","Gain":"获得","GAIN":"获得","Nothing this time":"这次没有收获","The Training Yard is open":"演武场已开放","The training yard is open":"演武场已开放","New":"新","NEW":"新","New feature":"新内容","THE TRAINING YARD IS OPEN":"演武场已开放","TRAINING YARD":"演武场","ALCHEMY HALL":"丹房","CLOSED ROOM":"闭关室","SECT HALL":"门派大厅","LIBRARY":"藏经阁","ARENA HALL":"比武堂","INFIRMARY":"医馆","STOREHOUSE":"库房","PRECIOUS LIBRARY":"藏经阁","Space / Enter or tap Strike on the gold mark":"空格 / 回车，或点「出手」命中金色标记","RECORDING...":"录制中…","Recording...":"录制中…","No drills ready: one returns every 4h.":"暂无演练可用：每 4 小时恢复一场。","No drills ready":"暂无演练可用","5th Form: Plum Blossom Storm":"第五招：梅花骤雨","Technique ceiling reached":"心法已达上限","No items in storehouse.":"库房中没有物品。","Wulin Tournament rounds":"武林大会轮次","No exchanges recorded.":"暂无交锋记录。","Seclusion costs double":"闭关代价翻倍","Murim Ranking sections":"武林排行分区","Prize sent to Mailbox":"奖励已寄至信鸽","Realm ceiling reached":"境界已达上限","Last season's top 10.":"上赛季前十。","E.g.: Cheon Yeo Woon":"例：天如云","出關 · Seclusion over":"出关 · 闭关结束","Qi and Stamina cost":"真气与体力消耗","Daily reward ready":"每日奖励可领取","行 Continue the run":"行 继续此程","Seclusion: collect":"闭关：收取","Ten Great Masters":"十大宗师","All zones retaken":"全区域已夺回","Equipment total":"装备合计","Leave seclusion":"出关","Awaiting winner":"等待对手","Forms per chain":"每轮连招数","Nothing to gain":"无所得","E.g.: Lone Pine":"例：孤松","Seal the doors":"关门落锁","Meridians open":"经脉已通","Enlightenments":"顿悟","Next milestone":"下一个里程碑","Audio controls":"音频控制","Restore drill":"恢复一场演练","Qi-projectile":"真气弹","Injury Resist":"内伤抗性","Higher Realm":"更高境界","行 Next fight":"行 下一战","Complete now":"立即完成","Rising Stars":"新星","chain damage":"连招伤害","Realm tiers":"境界层级","Conditional":"条件触发","Weak weapon":"兵器不合","Extra drill":"额外演练","chain speed":"连招速度","Form power":"招式威力","Also feeds":"同时供给","Tournament":"大会","All styles":"全流派","Sect Ranks":"门派位阶","Collection":"收藏","Comparing":"对比","Zone Sets":"区域套装","Try again":"再来一次","Pill shop":"丹药铺","✓ Cleared":"✓ 已通过","Character":"角色","Opponents":"对手","Momentum":"势头","Ultimate":"绝招","Ext / Qi":"外功 / 真气","Cooldown":"冷却","Rankings":"排行","Quarters":"居所","Qinggong":"轻功","Log out":"退出登录","Collect":"收取","Dismiss":"解散","Passive":"被动","Used in":"用于","Martial":"武学","Missing":"缺失","Season":"赛季","Source":"来源","damage":"伤害","Ranged":"远程","+1 now":"立即 +1","Prizes":"奖励","Status":"状态","Purge":"清毒","(NPC)":"（NPC）","Watch":"观战","Owned":"持有","歸 End":"歸 结束","Tempo":"节奏","Combo":"连招","Semis":"半决赛","Final":"决赛","Swap":"更换","Yang":"阳","You":"你","Win":"胜","Yin":"阴","PvE":"秘境","PvP":"比武","Buy":"购买","All":"全部","KO":"击倒","Seclusion up to":"可闭关至","up to":"最多","Click to inspect Character, Gear & Techniques":"点击查看角色、装备与心法","Character, Gear & Techniques":"角色、装备与心法","Something went wrong!":"出错了！","Click to inspect":"点击查看","Click to open":"点击打开","Click to view":"点击查看","The Sect is already under construction.":"门派已在营造中。","The Sect is under construction.":"门派正在营造。","Already under construction.":"已在营造中。","under construction":"营造中","Drills · +1 every":"演练 · 每回 +1，每隔","more for Combat Experience Lv":"点升到战意 Lv.","ready to circulate":"可行气","Cheon Ma's Shadow":"天魔影","Nokrim Iron Sovereign":"绿林铁霸王","Shaolin Vaira Abbot":"少林金刚方丈","Demonic Blade Guardian":"魔刀护法","Blood Demon Vanguard":"血魔先锋","Flame Hall Captain":"炎堂统领","Mount Hua Sword Elder":"华山剑长老","Yangtze River Reaver":"长江劫客","Cheon-Gwang Cadet":"天光剑徒","Black Market Saber":"黑市刀客","WEEKLY BRACKET":"每周赛制","Weekly bracket":"每周赛制","CLOSES IN":"剩余","Closes in":"剩余","CHALLENGE":"挑战","Challenge":"挑战","Runner-up":"亚军","Semifinalist":"四强","Out in the quarterfinals":"止步八强","WORKS":"营造中","Works":"营造中","The snow lotus of the Tianshan peaks (天山雪蓮湯): flesh and bone renewed, ready for four drills.":"天山雪莲入汤：血肉筋骨焕然一新，可支撑四场演练。","A root older than any Sect (千年人參湯): the body forgets its fatigue and readies three drills.":"比任何门派都古老的参根：一饮之下忘却疲乏，可支撑三场演练。","Tiger bone simmered through the night (虎骨湯): knits sore sinew fast enough to ready two drills.":"虎骨彻夜慢炖，酸痛的筋络迅速愈合，可支撑两场演练。","A hot herbal brew (藥湯): eases strained muscles and tendons, readying one drill.":"一碗热草药汤，松开紧绷的筋肉，可支撑一场演练。","Run the drills at the Training Yard":"去演武场完成演练","Run the drills at the Training Yard.":"去演武场完成演练。","RUN THE DRILLS AT THE TRAINING YARD":"去演武场完成演练","UP TO +400 XP/DRILL":"每次演练最多 +400 经验","DRILL":"演练","Up to +":"每次最多 +","XP / drill":"经验","+1 IN":"+1 倒计时：","+1 in":"+1 倒计时：","Full in":"满于","In seclusion for":"已闭关","requires":"需要","Breakthrough attempts":"突破尝试","Breakthrough attempt":"突破尝试","Milestones pay":"里程碑奖励","Deep in":"转为深伤将用","Shattered in":"崩坏将用","until collected":"直到收取","slots":"栏位","Space / Enter or tap":"空格 / 回车，或点按","on the gold mark":"命中金色标记","MARTIAL ARTS":"武功","Martial Arts":"武功","CULTIVATION TECHNIQUE":"心法","Cultivation Technique":"心法","SWORD":"剑","SABER":"刀","FIST":"拳","STR":"力量","AGI":"身法","opens at":"开放于","REOLL":"刷新","REROLL":"刷新","DAILY TICKETS":"每日门票","Daily tickets":"每日门票","Daily":"每日","Yellow Rank":"​","Heaven Rank":"​","Earth Rank":"​","Mystic Rank":"​","1st reach":"首达","Jade Gate Swordsman":"玉门剑客","Qi Circulation, with a steadier Qi flow. Lasts until the next circulation.":"，真气流转更稳。持续至下次行气。","Internal Energy on the next Qi Circulation":"内力（下次行气）","Acupuncture at the Infirmary, or a fight in which you burned a whole Qi reserve.":"在医馆针灸，或在一场战斗中耗尽全部真气。","Internal Energy on the next Qi Circulation, with a steadier Qi flow. Lasts until the next circulation.":"下次行气内力提升，真气流转更稳。持续至下一次行气。","Baek Cheon-Gye":"白千桂","BACK TO":"返回","Back to":"返回","GUARD BREAK":"破格挡","Guard break":"破格挡","ENEMY":"敌","Enemy":"敌","CHAIN":"连击","Chain":"连击","DRINK":"服用","Drink":"服用","+1 场演练":"+1 场演练","Stance break":"破防","Guard Break":"破格挡","Shaolin Vajra Abbot":"少林金刚方丈","Weekly Bracket":"每周赛制","sword":"剑","saber":"刀","fist":"拳","Slot I":"栏位一","Slot II":"栏位二","Slot III":"栏位三","Slot IV":"栏位四","in Qi Circulation":"于行气","ceiling of":"上限","yrs of Internal Energy":"年内力","FORMATION I - THRUST · COMBO":"第一式 - 突刺 · 连招","FORMATION II - SLASH · COMBO":"第二式 - 斩击 · 连招","FORMATION III - PARRY":"第三式 - 招架","FORMATION IV - THRUST · FINISHER":"第四式 - 突刺 · 终结技","FORMATION V - PARRY":"第五式 - 招架","+20% SWIFT: CLASH OF ITS FORMS WHEN ANSWERED":"+20% 迅捷：被应招时其招式的交锋更强","+50% XP AGAINST A HIGHER REALM":"对更高境界 +50% 经验","FORMS":"招式","CHAIN UP TO":"连招上限","MID":"中值","Numbers at your M5. Mastery raises the strength of every Form in the art (×0.93 today, ×1.03 at M12).":"数值按熟练度 5 计。熟练度会提升此武学每一招的威力（今日 ×0.93，熟练度 12 时 ×1.03）。","Sword Mastery: this art's XP raises it too (damage and Clash of all sword arts).":"剑法熟练：此武学所得经验也会提升它（影响所有剑法的伤害与交锋）。","Damage and Clash of all sword arts":"所有剑法的伤害与交锋","Top":"前","Hyeol Sa-gwi":"血沙鬼","Yun Seo-ha":"尹瑞河","Jin Mu-hyeon":"陈武贤","Monk Hye-gong":"慧空僧","Han Bing-ah":"韩冰娥","Namgung Ryeon":"南宫莲","Seol Ha-yeon":"雪夏妍","Northern Ice Palace":"北海冰宫","Namgung Family":"南宫世家","Emei":"峨眉","Mount Hua":"华山","Shaolin":"少林","Wudang":"武当","Qi Clash: a tied Counter between equals becomes a contest of Internal Energy":"真气对拼：同阶之间反击打平，改为比拼内力","Manifested Qi: an art used with a weapon of another style loses no strength":"凝气成形：以异流派兵器施展本门武功，威力不减","Invisible Sword: the weapon's material no longer limits the art's power":"无剑：兵器材质不再限制武功威力","Manifested Qi":"凝气成形","Invisible Sword":"无剑","chain up to":"连招上限","Chain up to":"连招上限","Formation I":"第一式","Formation II":"第二式","Formation III":"第三式","Formation IV":"第四式","Formation V":"第五式","FORMATION I":"第一式","FORMATION II":"第二式","FORMATION III":"第三式","FORMATION IV":"第四式","FORMATION V":"第五式","COMBO":"连招","Slot":"栏位","challengers of your Realm":"名同境界挑战者","challenger of your Realm":"名同境界挑战者","A defeat (or draw) in a zone, event or Arena, a Qi Deviation or a failed breakthrough.":"在区域、活动或比武中落败（或打平）、走火入魔，或突破失败。","A Qi Deviation or a failed breakthrough.":"走火入魔，或突破失败。","a Qi Deviation":"走火入魔","a failed breakthrough":"突破失败","A defeat (or draw) in a zone, event or Arena":"在区域、活动或比武中落败（或打平）","Clash won":"交锋获胜","more Stance":"点架势","Clash won takes":"交锋获胜额外削","RETURN TO THE":"返回","Return to the":"返回","Return to":"返回","MEET":"拜见","Meet":"拜见","READ THE MAIL":"读信","Read the mail":"读信","letter from the":"封来自","letters from the":"封来自","LEARNED":"已学会","Learned":"已学会","MASTERY":"熟练","EXECUTION":"处决","Execution":"处决","ITS FORMS ON AN OPEN TARGET":"对敞开目标施展其招式","Its Forms on an Open Target":"对敞开目标施展其招式","ROOTED":"定身","Rooted":"定身","CLASH OF ITS GUARD AND COUNTER":"其格挡与反击的交锋","Clash of its Guard and Counter":"其格挡与反击的交锋","Black Pine Pass: the Murim is talking":"黑松关：武林正在议论","Leader, word of what you did at Black Pine Pass came down the rivers before you did. The stone merchants pay tribute to whoever clears the road; I kept the Sect's share in Spirit Stones.":"掌门，你在黑松关所为一事，沿江传得比你还快。石商们会向清路之人纳贡；门派那一份我已折成灵石存下。","SWIFT":"迅捷","Swift":"迅捷","FURY":"怒意","FLOW":"顺流","Flow":"顺流","PRESSURE":"压迫","Pressure":"压迫","CLASH OF ITS FORMS WHEN ANSWERED":"被应招时其招式的交锋","Clash of its Forms when Answered":"被应招时其招式的交锋","ITS FORMS AS THE TORSO EMPTIES":"躯干倾空时施展其招式","Its Forms as the Torso Empties":"躯干倾空时施展其招式","ITS FORMS PER FORM LANDED BEFORE":"每有一招先行命中，其招式更强","Its Forms per Form Landed Before":"每有一招先行命中，其招式更强","STANCE DAMAGE OF ITS FORMS":"其招式的架势伤害","Stance Damage of its Forms":"其招式的架势伤害","Blade":"刀","Unarmed":"徒手","Staff":"棍","Spear":"枪","Dagger":"匕首","Polearm":"长兵","Saber Mastery":"刀法熟练","Fist Mastery":"拳法熟练","Staff Mastery":"棍法熟练","Spear Mastery":"枪法熟练","REPLAY":"再战","Replay":"再战","replay":"再战","Watch replay":"看回放","EQUIP GEAR FOR THE EMPTY SLOT":"为空栏位装备","Equip gear for the empty slot":"为空栏位装备","is ready":"已就绪","is ready …":"已就绪","is ready ...":"已就绪","is ready…":"已就绪","in your inventory":"在你的行囊中","is ready in your inventory":"已在行囊中，可装备","Closed-Door Meditation":"闭关打坐","CLOSED-DOOR MEDITATION":"闭关打坐","Closed-door meditation":"闭关打坐","Attempts":"次数","attempts":"次数","Attempt":"次数","Win a fight where your Torso or Head dropped to 25% or less.":"在一场战斗中获胜，且躯干或头部曾降至 25% 或更低。","Current mission and Sect alerts":"当前任务与门派提醒","Inspect Sect Leader":"查看掌门","Close inspector":"关闭查看面板","toward":"冲击","towards":"冲击","Toward":"冲击","Second Rate: the Dantian rose":"二流：丹田已开","I felt the change in your pulse before you told me: Second Rate. The elders of the neighboring sects sent Spirit Stones as a gift, which is how the Murim says 'we are watching'.":"还没等你开口，我先从你的脉象里听出来了：二流。邻近各派的宿老送来灵石作贺礼——这就是武林说「我们正看着你」的方式。","the Dantian rose":"丹田已开","we are watching":"我们正看着你","Cadet's Thrust":"新兵突刺","Serpent's Tongue":"蛇信","Rising Cut":"上撩","Seven Turns":"七转","Coiling Guard":"盘蛇守","Iron Guard":"铁架","Demon's Fang":"魔牙","Venom Fang":"毒牙","Snake's Recoil":"蛇反","won":"胜","next":"下一战","locked":"未解锁","Won":"胜","Loading":"载入中","free · equip":"免费 · 装备","Show what it does":"查看效果","See what it does":"查看效果","Collapse":"收起","what it gives":"效果","-piece":"件套","/s":"/秒","Grade":"品阶","In slot I":"位于栏位一","In slot II":"位于栏位二","In slot III":"位于栏位三","Mastery rises by using the art in fights.":"熟练度通过战斗中使用该武学提升。","OK":"确定","MERIDIANS OPENED":"经脉已通","Meridians opened":"经脉已通","Meridians Opened":"经脉已通","Internal Energy on the next Qi Circulation.":"内力（下次行气）","on the next Qi Circulation":"下次行气","MERIDIANS OPEN":"经脉已通","QI ON NEXT CIRCULATION":"内力（下次行气）","Qi on next circulation":"内力（下次行气）","% QI ON NEXT CIRCULATION":"% 内力（下次行气）","Known in the Province":"省内闻名","Known in the City":"城中闻名","Known in the Sect":"门内闻名","Known in the Realm":"天下闻名","Known across the Realm":"天下闻名","Known in the region":"本地闻名","Sells every manual":"出售全部秘籍","sells every manual":"出售全部秘籍","Sells advanced manuals":"出售高深秘籍","Sells basic manuals":"出售基础秘籍","Sells manuals":"出售秘籍","Already in another slot: the two swap places.":"已在其他栏位：两者互换位置。","Already in another slot: the two swap places":"已在其他栏位：两者互换位置","Already in another slot":"已在其他栏位","the two swap places":"两者互换位置","Active":"生效中","ACTIVE":"生效中","active":"生效中","Inactive":"未生效","INACTIVE":"未生效","Five Tigers Break the Door":"五虎破门","Plum Blossom Flare Burst":"梅花爆","Point-Blank Divine Fist":"贴身神拳","Dragon Crosses the Field":"龙行旷野","Five Furies Unleashed":"五怒齐发","Dragon Turns Its Head":"龙回首","Dragon Roars From Afar":"龙吟远震","First Tiger at the Gate":"一虎守门","Twenty-Four Blossoms":"二十四花","The Dragon Descends":"龙降","Falling Petal Return":"落瓣回旋","Bell-Ringing Return":"铃响回旋","Hundred Step Barrage":"百步连发","Dragon Shows Its Claw":"龙现爪","Crouching Tiger Guard":"伏虎守","Phantom Execution":"幻影处决","Monolith Pressure":"碑压","Bewildered Thrust":"迷魂刺","Coiled Dragon Guard":"盘龙守","Thousand Shadows":"千影","Heir's Judgement":"传人裁决","Muddled Cross-Guard":"乱云十字守","Three Furies Rising":"三怒升腾","Heavy Distant Fist":"重远拳","Planted Step Guard":"扎根守","Tiger Turns Back":"虎回身","Labyrinthine Feint":"迷阵虚招","Mad Bull Cleave":"蛮牛劈","Rockslide Return":"落石回旋","Sapphire Return":"青玉回旋","Exploding Fist":"爆拳","Demon Lord's Cut":"魔主斩","Erratic Return":"无序回旋","Returning Fury":"怒回","Wrath's Return":"怒意回旋","Swift Step Fist":"疾步拳","Shadow Severing":"断影","Ghost Riposte":"鬼影反击","Sura's Feast":"修罗盛宴","Roaring Tiger":"虎啸","Sapphire Trace":"青玉痕","Monolith Guard":"碑守","Rending Charge":"撕裂冲","Bloodied Guard":"血染守","First Blossom":"初花","Tangled Entry":"缠丝起手","Rock Splitter":"裂石","Chain of Five":"五连","Boulder Guard":"巨石守","Door Breaker":"破门","Petal Screen":"花屏","Phantom Draw":"幻影抽刀","Wall of Fury":"怒墙","Bull Charge":"蛮牛冲","Sura's Howl":"修罗吼","Veil Guard":"纱守","Plain Chop":"平斩","Haft Guard":"杆守","First Fury":"初怒","Plum Rain":"梅雨","Gore":"见血","Sentence of the Hall":"堂前宣判","Back of the Blade":"刀背","Crossed Forearms":"交臂","Demon Hammer":"魔锤","Straight Fist":"直拳","Head Taker":"取首","Spine Chop":"断脊","Rib Hook":"勾肋","Effects volume":"音效音量","Music volume":"音乐音量","Effects Volume":"音效音量","Music Volume":"音乐音量","Master volume":"总音量","Volume":"音量","Mute":"静音","Muted":"已静音","recovering":"疗伤中","Recovered":"已痊愈","% QI ON THE NEXT QI CIRCULATION":"% 真气（下次行气）","Qi on the next Qi Circulation":"真气（下次行气）","QI ON THE NEXT QI CIRCULATION":"真气（下次行气）","Beat":"节拍","BEAT":"节拍","beat":"节拍","Drill timing track":"演练节拍轨","Drill timing":"演练节拍","On beat":"踩中节拍","Off beat":"踏错节拍","pills yield":"丹药产出","Pills yield":"丹药产出","Pill yield":"丹药产出","Common pills":"普通丹药","Uncommon pills":"精良丹药","Rare pills":"稀有丹药","Epic pills":"史诗丹药","Legendary pills":"传说丹药","Mythic pills":"神话丹药","No purge charges ready.":"暂无清毒次数可用。","No purge charges ready":"暂无清毒次数可用","purge charges":"清毒次数","Purge charges":"清毒次数","charge ready":"次数可用","Sect":"门派","sect":"门派","SECT":"门派","Four were left on the stage and your name was one of them. In the tavern they already argue over who would have won the final.":"台上只剩四人，而你的名字就在其中。酒馆里已经在争，谁能拿下决赛。","Four were left on the stage and your name was one of them.":"台上只剩四人，而你的名字就在其中。","In the tavern they already argue over who would have won the final.":"酒馆里已经在争，谁能拿下决赛。","Herald":"纪事","herald":"纪事","HERALD":"纪事","This Week's Result":"本周战绩","THIS WEEK'S RESULT":"本周战绩","Next bracket":"下一轮","NEXT BRACKET":"下一轮","Champion":"冠军","CHAMPION":"冠军","Champion:":"冠军：","Snow Lotus Decoction":"雪莲汤","Ginseng Decoction":"人参汤","Crimson Dock Viper":"赤港毒蛇","River Iron Brawler":"江铁拳师","Ranking":"排名","RANKING":"排名","ranked":"已排名","Leader, the ranking week has closed and your name finished in Yellow Rank (黄). The Murim pays those who hold their position: here is your share. The ladder goes on, and next week has already begun.":"掌门，排行周已结算，你的名次止于黄阶（黄）。武林会给守住位置的人分红：这是你那份。阶梯仍在往上，下周已经开始了。","SEASON":"赛季","The Murim pays those who hold their position":"武林会给守住位置的人分红","the ladder goes on":"阶梯仍在往上","Leader, the ranking week has closed and your name finished in Yellow Rank. The Murim pays those who hold their position: here is your share. The ladder goes on, and next week has already begun.":"掌门，排行周已结算，你的名次止于黄阶。武林会给守住位置的人分红：这是你那份。阶梯仍在往上，下周已经开始了。","Leader, the ranking week has closed and your name finished in Yellow Rank (黃). The Murim pays those who hold their position: here is your share. The ladder goes on, and next week has already begun.":"掌门，排行周已结算，你的名次止于黄阶（黃）。武林会给守住位置的人分红：这是你那份。阶梯仍在往上，下周已经开始了。","Heavenly Snow Lotus":"天山雪莲","Thousand-Year Ginseng":"千年人参","Tiger Bone":"虎骨","Herbal":"药草","Lesser":"下品","River-Guard":"江卫","tiers":"阶","Tiers":"阶","TIERS":"阶","Arts'":"武学","Works in full once equipped; its tiers open with your Realm.":"装备后完全生效；其阶数随境界开放。","Works in full once equipped":"装备后完全生效","its tiers open with your Realm":"其阶数随境界开放","Technique":"心法","TECHNIQUE":"心法","technique":"心法","Peng Dae-ho":"彭大浩","Peng Family":"彭家","Ko Chil-bok":"高七福","Mu Myeong":"无名","Lone Wanderer":"独行客","Union":"联盟","Beggars' Union":"丐帮","Beggars":"丐帮","Beggars’ Union":"丐帮","Qi above the minimum":"超出最低值的真气","Base":"基础","BASE":"基础","against an enemy of a higher Realm":"与更高境界的敌人","an enemy of a higher Realm":"更高境界的敌人","Higher rarity is not immediate power: the art comes in with fewer Forms until Mastery rises.":"更高的品阶并不等于立竿见影的战力：熟练度上来之前，这门武学可用的招式更少。","Higher rarity is not immediate power":"更高的品阶并不等于立竿见影的战力","the art comes in with fewer Forms until Mastery rises":"熟练度上来之前，可用的招式更少","the Murim is talking":"武林正在议论","The Murim is talking":"武林正在议论","stone merchants":"石商","Minor":"小派","Minor sect":"小派","Restored":"已恢复","(Restored)":"（已恢复）","Acupuncture":"针灸","STRENGTH":"力量","Performs with Strength":"依力量","Performs with":"依","STAGGERED":"踉跄","Staggered":"踉跄","STUNNED":"眩晕","ILLUSION":"幻惑","BURNING":"灼烧","Burning":"灼烧","BLEEDING":"流血","Bleeding":"流血","POISONED":"中毒","Poisoned":"中毒","WEAKENED":"虚弱","Weakened":"虚弱","SLOWED":"迟缓","Slowed":"迟缓","FROZEN":"冰冻","Frozen":"冰冻","Ferrymaster":"渡主","ENRAGED":"激怒","Enraged":"激怒","SHIELDED":"护体","Shielded":"护体","GUARDING":"格挡中","Guarding":"格挡中","DODGING":"闪避中","Dodging":"闪避中","INVULNERABLE":"无敌","Invulnerable":"无敌","OPEN":"破防","HEALING":"疗伤","Healing":"疗伤","CONCENTRATING":"凝神","Concentrating":"凝神","PRESSURED":"受迫","FLOWING":"顺流","Duel":"对决","DUEL":"对决","Run":"行程","RUN":"行程","Semifinal":"半决赛","SEMIFINAL":"半决赛","Quarterfinal":"八强赛","Peng":"彭","MASTER":"宗师","ranged":"远程","techniques":"技艺","fell before you":"已在你面前倒下","Martial Arts, Cultivation, Qinggong and ranged":"武学、心法、轻功与远程","Martial Arts, Cultivation, Qinggong and ranged arts":"武学、心法、轻功与远程","Preparing the fight...":"正在准备战斗…","Preparing the fight…":"正在准备战斗…","Preparing the fight":"正在准备战斗","Preparing":"准备中","Max":"已满","MAX":"已满","Resets":"重置","resets":"重置","yrs of Qi":"年真气","your reflection knew every strike before you did":"你的倒影比你先知道每一击","Crown":"冠","Vest":"背心","Gloves":"手套","Coat":"袍","Silk":"丝绸","Demonic Crown":"天魔冠","FULL TODAY":"今日已满","Full today":"今日已满","Full Today":"今日已满","Renowned":"名门","RENOWNED":"名门","renowned":"名门","Obscure":"无名","OBSCURE":"无名","Local":"乡里","LOCAL":"乡里","Provincial":"省内","PROVINCIAL":"省内","Work complete":"营造完成","WORK COMPLETE":"营造完成","Work Complete":"营造完成","Work done":"营造完毕","Cultivating in Closed Room":"在闭关室修炼","Cultivating in the Closed Room":"在闭关室修炼","Cultivating":"修炼中","CULTIVATING":"修炼中","No cap":"无上限","Log":"战报","LOG":"战报","log":"战报","Lost":"败","LOST":"败","lost":"败","Held":"守住","HELD":"守住","held":"守住"};
  const TPL_RAW = [["^[Ll][Oo][Gg] \\(([0-9]+)\\)$","战报（$1）"],["^([0-9]+) · ([0-9]+) for (.+?) · cap ([0-9]+)$","$1 · 晋升$3需 $2 · 上限 $4"],["^([0-9]+) · ([0-9]+) for (.+)$","$1 · 晋升$3需 $2"],["^Full in (\\d+)h (\\d+)min\\.?$","$1 小时 $2 分后修满"],["^Full in (\\d+)h\\.?$","$1 小时后修满"],["^Full in (\\d+)min\\.?$","$1 分钟后修满"],["^Full in (\\d+)m (\\d+)s\\.?$","$1 分 $2 秒后修满"],["^Cultivating in (.+)$","在$1修炼"],["^(\\d+) s$","$1 秒"],["^(\\d+) min$","$1 分钟"],["^(\\d+) h$","$1 小时"],["^(\\d+) d$","$1 天"],["^The (.+?) won: your reflection knew every strike before you did\\.$","$1取胜：你的倒影比你先知道每一击。"],["^[−\\-]([\\d.]+) yrs of Qi\\.?$","失去 $1 年真气。"],["^(.+?) Qi Deviation: (.+?)\\.$","$1：$2。"],["^(\\d+)d (\\d+)h$","$1 天 $2 小时"],["^(\\d+)d$","$1 天"],["^(\\d+)d (\\d+)h (\\d+)m$","$1 天 $2 小时 $3 分"],["^Last season's top (.+)$","上赛季前 $1"],["^Resets (.+)$","$1 重置"],["^[✓√] 1st reach$","✓ 首达"],["^1st reach (.+)$","首达 $1"],["^Max (.+)$","$1已满"],["^The (.+?) fell before you\\. Breakthrough! Ascended to (.+?)\\.$","$1已在你面前倒下。突破成功！已晋入$2。"],["^Learn (\\d+) techniques \\((.+?)\\)\\.$","习得 $1 门技艺（$2）。"],["^Breakthrough! Ascended to (.+?)\\.$","突破成功！已晋入$1。"],["^(.+?) Run · (.+)$","$1 行程 · $2"],["^Run · (.+)$","行程 · $1"],["^Round (\\d+)$","第 $1 轮"],["^([\\u4e00-\\u9fff]) [A-Za-z]+ · PERFORMS WITH STRENGTH (\\d+)/(\\d+)$","$1 · 依力量 $2/$3 发挥"],["^([\\u4e00-\\u9fff]) [A-Za-z]+ · [Pp]erforms with Strength (\\d+)/(\\d+)$","$1 · 依力量 $2/$3 发挥"],["^Performs with Strength (\\d+)/(\\d+)$","依力量 $1/$2 发挥"],["^PERFORMS WITH STRENGTH (\\d+)/(\\d+)$","依力量 $1/$2 发挥"],["^Lv\\.(\\d+) \\(Restored\\)$","Lv.$1（已恢复）"],["^(\\w+) \\((\\d+) max\\)$","$1（上限 $2 次）"],["^Lv\\.(\\d+) · (.+?) \\((\\d+) max\\) · Deep in (\\d+) min$","Lv.$1 · $2（上限 $3 次）· $4 分钟后转为深伤"],["^Lv\\.(\\d+) · (.+?) \\((\\d+) max\\) · Pills yield \\+(\\d+)%$","Lv.$1 · $2（上限 $3 次）· 丹药产出 +$4%"],["^· Lv\\.(\\d+) \\(Restored\\)$","· Lv.$1（已恢复）"],["^Endure (\\d+) exchanges in one fight against an enemy of a higher Realm\\.?$","在一场战斗中与更高境界的敌人交手 $1 回合。"],["^Base \\+(\\d+)% · Qi above the minimum \\+(\\d+)%$","基础 +$1% · 超出最低值的真气 +$2%"],["^Base \\+(\\d+)%$","基础 +$1%"],["^Technique ×([\\d.]+)$","心法 ×$1"],["^TECHNIQUE ×([\\d.]+)$","心法 ×$1"],["^(\\d+)× 下品 (.+)$","$1× 下品$2"],["^(\\d+)/(\\d+) tiers$","$1/$2 阶"],["^(\\d+)× (.+) 汤药$","$1× $2汤"],["^(\\d+)× (.+) 灵药$","$1× $2灵药"],["^(\\d+)× (.+)$","$1× $2"],["^Drink (.+): \\+(\\d+) drills$","服用$1：+$2 场演练"],["^Drink (.+): \\+(\\d+) drills?\\.$","服用$1：+$2 场演练。"],["^(\\d+) drills?$","$1 场演练"],["^[Ww]ulin Herald$","武林纪事"],["^武林 Herald$","武林纪事"],["^Champion: (.+)$","冠军：$1"],["^CHAMPION: (.+)$","冠军：$1"],["^No (.+) charges ready\\.$","暂无$1次数可用。"],["^(\\d+)/(\\d+) charges? ready\\.?$","次数 $1/$2"],["^pills yield \\+(\\d+)%$","丹药产出 +$1%"],["^MERIDIANS OPENED · \\+(\\d+)% QI ON THE NEXT QI CIRCULATION$","经脉已通 · +$1% 真气（下次行气）"],["^Meridians opened · \\+(\\d+)% Qi on the next Qi Circulation$","经脉已通 · +$1% 真气（下次行气）"],["^MERIDIANS OPEN · \\+(\\d+)% QI ON THE NEXT QI CIRCULATION$","经脉已通 · +$1% 真气（下次行气）"],["^Meridians open · \\+(\\d+)% Qi on the next Qi Circulation$","经脉已通 · +$1% 真气（下次行气）"],["^MERIDIANS OPENED · \\+(\\d+)% QI ON NEXT CIRCULATION$","经脉已通 · +$1% 真气（下次行气）"],["^Meridians opened · \\+(\\d+)% Qi on next circulation$","经脉已通 · +$1% 真气（下次行气）"],["^GUARD BREAK -(\\d+)$","破格挡 -$1"],["^Guard break -(\\d+)$","破格挡 -$1"],["^Guard Break -(\\d+)$","破格挡 -$1"],["^6th Form: (.+), (.+)$","第六式：$1，$2"],["^7th Form: (.+), (.+)$","第七式：$1，$2"],["^8th Form: (.+), (.+)$","第八式：$1，$2"],["^9th Form: (.+), (.+)$","第九式：$1，$2"],["^10th Form: (.+), (.+)$","第十式：$1，$2"],["^MERIDIANS OPEN · \\+(\\d+)% QI ON NEXT CIRCULATION$","经脉已通 · +$1% 内力（下次行气）"],["^Meridians open · \\+(\\d+)% Qi on next circulation$","经脉已通 · +$1% 内力（下次行气）"],["^MERIDIANS OPENED · \\+(\\d+)% QI ON NEXT CIRCULATION$","经脉已通 · +$1% 内力（下次行气）"],["^Meridians opened · \\+(\\d+)% Qi on next circulation$","经脉已通 · +$1% 内力（下次行气）"],["^MERIDIANS OPENED · \\+(\\d+)% Internal Energy on the next Qi Circulation\\.?$","经脉已通 · +$1% 内力（下次行气）"],["^Meridians opened · \\+(\\d+)% Internal Energy on the next Qi Circulation\\.?$","经脉已通 · +$1% 内力（下次行气）"],["^\\+(\\d+)% Internal Energy on the next Qi Circulation\\.?$","内力（下次行气）+$1%"],["^1st Form: (.+), (.+)$","第一式：$1，$2"],["^2nd Form: (.+), (.+)$","第二式：$1，$2"],["^3rd Form: (.+), (.+)$","第三式：$1，$2"],["^4th Form: (.+), (.+)$","第四式：$1，$2"],["^5th Form: (.+), (.+)$","第五式：$1，$2"],["^(.+)\\. (?:Show|See) what it does$","$1。查看效果"],["^(.+)\\. Collapse$","$1。收起"],["^Cultivation Technique: (.+)\\. See what it does$","心法：$1。查看效果"],["^Qinggong: (.+)\\. See what it does$","轻功：$1。查看效果"],["^Martial Art slot I: (.+)\\. See what it does$","武学栏位一：$1。查看效果"],["^Martial Art slot II: (.+)\\. See what it does$","武学栏位二：$1。查看效果"],["^Martial Art slot III: (.+)\\. See what it does$","武学栏位三：$1。查看效果"],["^Fight (\\d+) · (.+) \\((won|next|locked)\\)$","第$1战 · $2（$3）"],["^Mastery (\\d+) of (\\d+): what it gives$","熟练度 $1/$2：效果"],["^M(\\d+)/(\\d+)$","熟练 $1/$2"],["^M(\\d+) (\\+.+)$","熟练 $1 $2"],["^M(\\d+) (×.+)$","熟练 $1 $2"],["^M(\\d+) (\\d+%)$","熟练 $1 $2"],["^(.+?) · [Tt]owards? (.+)$","$1 · 冲击$2"],["^(.+?) — [Tt]owards? (.+)$","$1 — 冲击$2"],["^Breakthrough! Ascended to (.+)\\.$","突破成功！已晋入$1。"],["^(\\d+)h (\\d+)m (\\d+)s left$","剩余 $1 小时 $2 分 $3 秒"],["^(\\d+)h (\\d+)m left$","剩余 $1 小时 $2 分"],["^(\\d+)m (\\d+)s left$","剩余 $1 分 $2 秒"],["^(\\d+)h left$","剩余 $1 小时"],["^(\\d+)m left$","剩余 $1 分钟"],["^(\\d+)s left$","剩余 $1 秒"],["^(.+?) is ready in your inventory$","$1已在行囊中，可装备"],["^(.+?) is ready\\s*(\\.\\.\\.|…|\\.)?$","$1已就绪"],["^You are (.+?) — expect to lose; break through in the Closed Room first$","你现在是$1，硬拼多半要输；先去闭关室突破"],["^You are (.+?) - expect to lose; break through in the Closed Room first$","你现在是$1，硬拼多半要输；先去闭关室突破"],["^this art's XP raises it too \\(damage and Clash of all (.+) arts\\)\\.$","此武学所得经验也会提升它（影响所有$1类武学的伤害与交锋）。"],["^(\\d+) letters? from the (.+)$","$1 封来自$2的信"],["^LEARNED · MASTERY (\\d+)$","已学会 · 熟练 $1"],["^Learned · Mastery (\\d+)$","已学会 · 熟练 $1"],["^\\+(\\d+)% (.+)$","+$1% $2"],["^Numbers at your M(\\d+)\\. Mastery raises the strength of every Form in the art \\(×([\\d.]+) today, ×([\\d.]+) at M(\\d+)\\)\\.$","数值按熟练度 $1 计。熟练度会提升此武学每一招的威力（今日 ×$2，熟练度 $4 时 ×$3）。"],["^MEET (.+)$","拜见$1"],["^Meet (.+)$","拜见$1"],["^RETURN TO THE (.+)$","返回$1"],["^Return to the (.+)$","返回$1"],["^RETURN TO (.+)$","返回$1"],["^Clash won takes (\\d+) more Stance$","交锋获胜额外削 $1 点架势"],["^(\\d+) challengers? of your Realm$","$1 名同境界挑战者"],["^(\\d+) challengers? ready$","$1 名挑战者待战"],["^II$","二"],["^III$","三"],["^IV$","四"],["^V$","五"],["^Formation I · (.+)$","第一式 · $1"],["^FORMATION I · (.+)$","第一式 · $1"],["^Formation II · (.+)$","第二式 · $1"],["^FORMATION II · (.+)$","第二式 · $1"],["^Formation III · (.+)$","第三式 · $1"],["^FORMATION III · (.+)$","第三式 · $1"],["^Formation IV · (.+)$","第四式 · $1"],["^FORMATION IV · (.+)$","第四式 · $1"],["^Formation V · (.+)$","第五式 · $1"],["^FORMATION V · (.+)$","第五式 · $1"],["^招式 · chain up to (\\d+)$","招式 · 连招上限 $1"],["^招式 · CHAIN UP TO (\\d+)$","招式 · 连招上限 $1"],["^(.+?) · [Cc][Hh][Aa][Ii][Nn] [Uu][Pp] [Tt][Oo] (\\d+)$","$1 · 连招上限 $2"],["^[Cc]hain up to (\\d+)$","连招上限 $1"],["^CHAIN UP TO (\\d+)$","连招上限 $1"],["^Formation I - (.+)$","第一式 - $1"],["^Formation II - (.+)$","第二式 - $1"],["^Formation III - (.+)$","第三式 - $1"],["^Formation IV - (.+)$","第四式 - $1"],["^Formation V - (.+)$","第五式 - $1"],["^FORMATION I - (.+)$","第一式 - $1"],["^FORMATION II - (.+)$","第二式 - $1"],["^FORMATION III - (.+)$","第三式 - $1"],["^FORMATION IV - (.+)$","第四式 - $1"],["^FORMATION V - (.+)$","第五式 - $1"],["^(\\d+)% to M(\\d+)$","熟练 $2 进度 $1%"],["^(\\d+)% TO M(\\d+)$","熟练 $2 进度 $1%"],["^FORMATION (I|II|III|IV|V) - ([A-Z]+)$","第$1式 - $2"],["^FORMS · CHAIN UP TO (\\d+)$","招式 · 连招上限 $1"],["^(.+) · (\\d+)% TO M(\\d+)$","$1 · 熟练 $3 进度 $2%"],["^(\\d+)% TO M(\\d+)$","熟练 $2 进度 $1%"],["^(\\d+) at M(\\d+)$","熟练 $2 时 $1"],["^(\\d+)% at M(\\d+)$","熟练 $2 时 $1%"],["^\\+(\\d+)% XP AGAINST A HIGHER REALM$","对更高境界 +$1% 经验"],["^打坐: 真气 ×(\\d+) in Qi Circulation · ceiling of (\\d+) yrs of Internal Energy$","打坐：真气 ×$1 于行气 · 内力上限 $2 年"],["^The next zone, event or Arena fight starts with (\\d+)% body\\. A defeat with this wound shatters it and incapacitates you for combat\\. Heals on its own in (\\d+)min at Infirmary Lv\\.(\\d+), (\\d+)s at Lv\\.(\\d+), or instantly with Recovery Elixir at the Infirmary\\.$","下一个区域、活动或比武开场时体魄只有 $1%。带着此伤落败，伤势会崩坏，使你无法再战。医馆 Lv.$3 时 $2 分钟自行愈合，Lv.$5 时 $4 秒，或在医馆用回元散立即恢复。"],["^The next zone, event or Arena fight starts with (\\d+)% body\\. A defeat with this wound shatters it and incapacitates you for combat\\. Heals on its own in (.+?) at Infirmary Lv\\.(\\d+), (.+?) at Lv\\.(\\d+), or instantly with Recovery Elixir at the Infirmary\\.$","下一个区域、活动或比武开场时体魄只有 $1%。带着此伤落败，伤势会崩坏，使你无法再战。医馆 Lv.$3 时 $2 自行愈合，Lv.$5 时 $4，或在医馆用回元散立即恢复。"],["^A defeat with this wound shatters it and incapacitates you for combat\\.$","带着此伤落败，伤势会崩坏，使你无法再战。"],["^[Cc]hain ×(\\d+)$","连击 ×$1"],["^CHAIN ×(\\d+)$","连击 ×$1"],["^\\+(\\d+)% Internal Energy on the next Qi Circulation.*$","下次行气内力 +$1%，真气流转更稳，持续至下一次行气。"],["^Acupuncture at the Infirmary.*$","在医馆针灸，或在一场战斗中耗尽全部真气。"],["^Slot I · opens at (.+)$","栏位一 · $1 开放"],["^Slot II · opens at (.+)$","栏位二 · $1 开放"],["^Slot III · opens at (.+)$","栏位三 · $1 开放"],["^Slot IV · opens at (.+)$","栏位四 · $1 开放"],["^Deep in (\\d+) min, Shattered in (\\d+) min$","$1 分钟后转为深伤，$2 分钟后崩坏"],["^Deep in (\\d+)m, Shattered in (\\d+)m$","$1 分钟后转为深伤，$2 分钟后崩坏"],["^(\\d+) Breakthrough attempts?$","$1 次突破尝试"],["^Milestones pay \\+(\\d+)% Gold$","里程碑奖励 +$1% 黄金"],["^(\\d+)/(\\d+) slots$","$1/$2 栏位"],["^Top (\\d+)%$","前 $1%"],["^Jade Gate (.+)$","玉门$1"],["^The snow lotus.*$","天山雪莲入汤：血肉筋骨焕然一新，可支撑四场演练。"],["^A root older than any Sect.*$","比任何门派都古老的参根：一饮之下忘却疲乏，可支撑三场演练。"],["^Tiger bone.*$","虎骨彻夜慢炖，酸痛的筋络迅速愈合，可支撑两场演练。"],["^A hot herbal brew.*$","一碗热草药汤，松开紧绷的筋肉，可支撑一场演练。"],["^h$","小时"],["^m$","分"],["^s$","秒"],["^[Rr]un the drills at the (.+)$","去$1完成演练"],["^[Cc]irculate Qi in the (.+)$","在$1行气"],["^[Hh]eal at the (.+)$","去$1疗伤"],["^[Bb]uy (.+) at the (.+)$","在$2购买$1"],["^CLOSES IN (\\d+)h (\\d+)min$","剩余 $1 小时 $2 分"],["^CLOSES IN (\\d+)h$","剩余 $1 小时"],["^CLOSES IN (\\d+)m$","剩余 $1 分钟"],["^(\\d+)h (\\d+)min$","$1 小时 $2 分"],["^(\\d+)h (\\d+)m$","$1 小时 $2 分"],["^Wound: (.+)$","伤势：$1"],["^Wound (.+)$","伤势：$1"],["^(\\d+) drills?$","$1 场演练"],["^(\\d+) drills? ready$","$1 场演练"],["^(\\d+) pills?$","$1 枚丹药"],["^(\\d+) pills? ready$","$1 枚丹药"],["^(\\d+) items?$","$1 件物品"],["^(\\d+) masters?$","$1 位师父"],["^(\\d+) fights?$","$1 场战斗"],["^(\\d+) days?$","$1 天"],["^Click to inspect (.+)$","点击查看$1"],["^Tap to see (.+)$","点按查看$1"],["^Seclusion up to (\\d+)h$","可闭关至 $1 小时"],["^Seclusion up to (.+)$","可闭关至 $1"],["^Drills · \\+1 every (\\d+)[Hh]$","演练 · 每 $1 小时 +1"],["^Drills · \\+1 every (\\d+)[Hh] (\\d+)[Mm]$","演练 · 每 $1 小时 $2 分 +1"],["^(\\d+)[Hh]$","$1 小时"],["^(\\d+)[Mm]$","$1 分钟"],["^Drills · \\+1 every (\\d+)h (\\d+)m$","演练 · 每 $1 小时 $2 分 +1"],["^Drills · \\+1 every (\\d+)h$","演练 · 每 $1 小时 +1"],["^Beat (\\d+)/(\\d+)$","第 $1/$2 拍"],["^No drills ready: one returns every (.+)$","暂无演练可用：每 $1 恢复一场。"],["^Drills · \\+1 every (.+)$","演练 · 每 $1 +1"],["^THE (.+?) IS OPEN$","$1已开放"],["^[Nn][Ee][Ww]: (.+)$","新：$1"],["^[Dd][Rr][Ii][Ll][Ll][Ss] · \\+1 [Ee][Vv][Ee][Rr][Yy] (.+)$","演练 · 每 $1 +1"],["^[Uu][Pp] [Tt][Oo] \\+(\\d+) [Xx][Pp] / [Dd][Rr][Ii][Ll][Ll]$","每次演练最多 +$1 经验"],["^The (.+?) is open$","$1已开放"],["^TRAIN IN THE ([A-Z ]+)$","在$1修炼"],["^DRILLS · \\+1 EVERY (.+)$","演练 · 每 $1 +1"],["^DRILLS? · \\+1 EVERY (.+)$","演练 · 每 $1 +1"],["^UP TO \\+(\\d+) XP / DRILL$","每次演练最多 +$1 经验"],["^(\\d+) · (\\d+) for (.+?) · cap (\\d+)$","$1 · $2 达$3 · 上限 $4"],["^(\\d+) drills? ready$","$1 场演练"],["^Combat XP only comes from fights: (\\d+) more for Combat Experience Lv ?(\\d+)\\.$","战意只由实战而来：还需 $1 点升到战意 Lv.$2"],["^Combat XP only comes from fights:$","战意只由实战而来："],["^(\\d+) more for Combat Experience Lv ?(\\d+)\\.?$","还需 $1 点升到战意 Lv.$2"],["^more for Combat Experience Lv ?(\\d+)\\.?$","还需经验升到战意 Lv.$1"],["^Seclusion opens at Closed Room Lv\\.(\\d+)\\.$","闭关在闭关室 Lv.$1 开放。"],["^(.+?) opens at (.+?) Lv\\.(\\d+)\\.$","$1在$2 Lv.$3开放。"],["^(\\d+) / (\\d+) fights$","$1 / $2 场"],["^(\\d+) / (\\d+) yrs$","$1 / $2 年"],["^(\\d+) yrs$","$1 年"],["^(\\d+)min$","$1 分钟"],["^(\\d+) min$","$1 分钟"],["^Lv\\.(\\d+) · Acupuncture \\(1 max, every 4h\\) · Deep in (\\d+) min$","Lv.$1 · 针灸（上限 1 次，每 4 小时）· $2 分钟后转为深伤"],["^Seal of the (.+)$","$1之印"],["^(.+) sect compound$","$1 门派驻地"],["^Next: (.+)$","下一级：$1"],["^Next step: (.+?)\\. (.+)$","下一步：$1。$2"],["^(\\d+) variants · Official: (.+)$","$1 个版本 · 官方：$2"],["^Win a fight landing (\\d+) Parries\\.$","以 $1 次招架赢下一战。"],["^Open (.+?) fullscreen with slow motion$","全屏慢动作查看 $1"],["^(\\d+) CP$","战力 $1"],["^(\\d+) actions/s$","每秒 $1 次"],["^(\\d+)/(\\d+) fights$","$1/$2 场战斗"],["^\\+(\\d+)% against (Dodge|Parry)$","对$2 +$1%"],["^([\\d.]+)% against (Dodge|Parry)$","对$2 $1%"],["^([+\\-]?\\d+)% Qi on next Qi Circulation$","下次行气时真气 $1%"],["^(\\d+) max, every (\\d+)h$","上限 $1 次，每 $2 小时"],["^Every (.+)$","每 $1"],["^(\\d+) / (\\d+)$","$1 / $2"],["^Start: Fight (\\d+)$","开始：第 $1 战"],["^(?:Acupuncture|针灸) \\((\\d+) max, every (\\d+)h\\)$","针灸（上限 $1 次，每 $2 小时）"],["^Deep in (\\d+) min$","$1 分钟后转为深伤"],["^\\+(\\d+)% Increased attack speed$","攻速 +$1%"],["^\\+(\\d+)% Attack$","攻击 +$1%"],["^\\+(\\d+)% Defense$","防御 +$1%"],["^Works: Sect → Lv\\.(\\d+)$","营造：门派 → Lv.$1"],["^Level (\\d+)$","等级 $1"],["^Qi Circulation · Seclusion$","行气 · 闭关"],["^Swap (.+)$","更换 $1"],["^On road · (.+)$","路上 · $1"],["^Act (\\d+)$","第 $1 幕"],["^Act (\\d+) · Zone (\\d+)$","第 $1 幕 · 区域 $2"],["^Act (\\d+) · (.+)$","第 $1 幕 · $2"],["^\\+(\\d+) XP · (\\d+) skills?$","+$1 经验 · $2 项武功"],["^M(\\d+)$","熟练 $1"],["^Lv (\\d+)$","等级 $1"],["^\\+(\\d+) XP · (.+)$","+$1 经验 · $2"],["^\\+(\\d+) XP$","+$1 经验"],["^Incapacitated: no zone, event or Arena fights until the wound returns to Deep\\. Returns to Deep on its own in (\\d+)min at Infirmary Lv\\.(\\d+), (\\d+)min at Lv\\.(\\d+), or instantly with Recovery Elixir at the Infirmary\\.$","无法行动：伤势未回到「深伤」之前，不能出征、参加活动或比武。在医馆 Lv.$2 时 $1 分钟 / Lv.$4 时 $3 分钟自行回落，或在医馆用回元散立即恢复。"],["^Incapacitated: no zone, event or Arena fights until the wound returns to Deep\\.$","无法行动：伤势未回到「深伤」之前不能出征、参加活动或比武。"],["^Heal the wound at the Infirmary$","去医馆疗伤"],["^Train in the (.+)$","在$1修炼"],["^(\\d+) pills? ready to circulate$","有 $1 枚丹药可行气"],["^(\\d+)h (\\d+)m$","$1 小时 $2 分"],["^(\\d+)m (\\d+)s$","$1 分 $2 秒"],["^(\\d+)h$","$1 小时"],["^(\\d+)m$","$1 分钟"],["^(\\d+)s$","$1 秒"],["^(\\d+) items? stored$","存放 $1 件物品"],["^(\\d+) pills? ready$","有 $1 枚丹药"],["^(.+) \\(absorption (\\d+)%\\)$","$1（吸收 $2%）"],["^(\\d+)% of Qi retained$","保留 $1% 真气"]];
  const TPL_USER_RAW = [["^Lv\\.(\\d+) · Acupuncture \\((\\d+) max\\) · Deep in (.+?), Shattered in (.+?)$","Lv.$1 · 针灸（上限 $2 次）· $3后转为深伤，$4后崩坏"],["^([\\u4e00-\\u9fff]+)：(\\S.*?)\\. (\\S+)$","$1：$2。$3"],["^Learn (\\d+) techniques \\((.+?)\\)\\.$","习得 $1 门技艺（$2）。"],["^Leader, word of what you did at (.+?) came down the rivers before you did\\. The stone merchants pay tribute to whoever clears the road; I kept the Sect's share in Spirit Stones\\.$","掌门，你在$1所为一事，沿江传得比你还快。石商们会向清路之人纳贡；门派那一份我已折成灵石存下。"],["^A defeat \\(or draw\\) while already at a (.+?)\\.$","在已是「$1」的情况下落败（或打平）。"],["^I felt the change in your pulse before you told me: (.+?)\\. The elders of the neighboring sects sent Spirit Stones as a gift, which is how the Murim says [\"'“”](.+?)[\"'“”]\\.$","还没等你开口，我先从你的脉象里听出来了：$1。邻近各派的宿老送来灵石作贺礼——这就是武林说「我们正看着你」的方式。"],["^The gong rang three times and the stage fell silent: this week's Wulin Tournament has its owner\\. Let the whole Murim hear the name of (.+)\\.$","锣响三声，台上骤然寂静：本周武林大会已定其主。让整个武林听见$1的名字。"],["^(.+?) Sect$","$1 门派"],["^(.+?) Sect · Sect Leader$","$1 门派 · 掌门"],["^(.+?) sect compound$","$1 门派驻地"],["^Seal of the (.+)$","$1之印"],["^(.+?) with current equipment$","$1 当前装备"],["^(.+?) finishing the Qi Circulation$","$1 行气完毕"],["^(.+?) circulating Qi$","$1 正在行气"],["^(.+?) · Qi ×(.+)$","$1 · 真气 ×$2"],["^(.+?) is on the road$","$1 已上路"],["^Sect of (.+)$","$1 门派"]];
  const TERMS = {"Martial Art":"武功","Sect Works":"门派营造","Sect Level":"门派等级","Sect Gate":"山门","Sect Hall":"门派大厅","Closed Room":"闭关室","Training Yard":"演武场","Alchemy Hall":"丹房","Arena Hall":"比武堂","Infirmary":"医馆","Storehouse":"库房","Library":"藏经阁","Combat Power":"战力","Internal Energy":"内力","Internal Injury":"内伤","Qi Clash":"真气对拼","Dantian KO":"丹田受创","Stance Break":"破防","Combat Experience":"战意","Combat Sense":"战感","Spirit Stones":"灵石","Main Questline":"主线","Current Objective":"当前目标","Third Rate":"三流","Second Rate":"二流","First Rate":"一流","Supreme Master":"超绝顶","Life and Death":"生死境","Grandmaster":"化境","Mastery":"熟练度","Cultivation":"修为","Stamina":"体力","Armour":"护甲","Parry":"招架","Dodge":"闪避","Guard":"格挡","Counter":"反击","Clash":"交锋","Stance":"架势","Finisher":"终结技","Weapon":"兵器","Headwear":"头饰","Amulet":"护符","Inventory":"行囊","Black Pine Pass":"黑松隘","Black Pine Chief":"黑松寨主","Golden Eye":"金瞳","Heavenly Demon":"天魔","Demonic Cult":"魔教","Mount Hua":"华山","Shaolin":"少林","Wudang":"武当","Namgung":"南宫","Beggars":"丐帮","Unorthodox Alliance":"邪道同盟","Blade God":"刀神","North Sea Ice Palace":"北海冰宫","Flame Hall":"炎堂","Shadow Clan":"影门","Blood Cult":"血教","Green Forest":"绿林","Ten Thousand People Clan":"万人帮","Sword Qi":"剑气","Fist Qi":"拳劲","Taiji":"太极","Quanzhen":"全真","Wulin":"武林","Murim":"武林","Sect":"门派","Master":"绝顶","Realm":"境界","Damage":"伤害","Defense":"防御","Strength":"力量","Agility":"身法","Body":"体魄","Meditation":"打坐","Seclusion":"闭关","Acupuncture":"针灸","Decoction":"汤药","Breakthrough":"突破","Mission":"任务","Zone":"区域","Rewards":"奖励","History":"历史"};

  const TPLS = TPL_RAW.map(function (p) { return [new RegExp(p[0]), p[1]]; });
  // 允许保留玩家自建名字的模板（名字不译，只译固定词）
  const TPLS_USER = TPL_USER_RAW.map(function (p) { return [new RegExp(p[0]), p[1]]; });

  const HAS_ASCII = /[A-Za-z]/;


  const termKeys = Object.keys(TERMS).sort(function (a, b) { return b.length - a.length; });
  const escapeRe = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  const TERM_RE = new RegExp('(?<![A-Za-z-])(' + termKeys.map(escapeRe).join('|') + ')(?![A-Za-z-])', 'g');

  let DICT_SIG = 'v0';   // 词典版本戳（在 VERSION 定义后初始化）
  const LS_KEY = 'murin-zh-lang';
  const LS_SKIP = 'murin-zh-skip';
  // 不译名单：把玩家自建名从这里挂进去，命中则原样保留（应对玩家名与 NPC 名撞车）
  let SKIP_SET = {};
  // 内置白名单：这些是玩家/门派自建名，永远原样保留（用户仍可通过不译名单增补）
  const NAME_WHITELIST = ['Murin', 'LinLei', 'Zankos', 'Zankas', 'Yu Lan Ge'];
  function loadSkip() {
    SKIP_SET = {};
    for (let i = 0; i < NAME_WHITELIST.length; i++) SKIP_SET[NAME_WHITELIST[i]] = 1;
    try {
      const raw = localStorage.getItem(LS_SKIP);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) for (let i = 0; i < arr.length; i++) if (arr[i]) SKIP_SET[String(arr[i]).trim()] = 1;
      }
    } catch (e) {}
  }
  function addSkip(name) {
    const n = String(name || '').trim();
    if (!n) return null;
    loadSkip();
    SKIP_SET[n] = 1;
    try { localStorage.setItem(LS_SKIP, JSON.stringify(Object.keys(SKIP_SET))); } catch (e) {}
    const zh = DICT[n];
    if (zh) restoreByValue(zh, n);   // 已翻成中文的节点回退成原名
    return n;
  }
  // 把已经翻成中文的节点还原成名字原文（加入不译名单时用）
  function restoreByValue(zhText, origText) {
    if (!zhText) return 0;
    let n = 0;
    const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = w.nextNode())) {
      if ((node.nodeValue || '').trim() === zhText) { node.nodeValue = node.nodeValue.replace(zhText, origText); n++; }
    }
    return n;
  }

  function clearSkip() {
    try { localStorage.removeItem(LS_SKIP); } catch (e) {}
    loadSkip();
  }
  const state = { lang: 'zh' };

  /* -------------------------- 字符串翻译 -------------------------- */
  /* TR-START */
  const CJK_CHAR = /[\u3400-\u9FFF\u3000-\u303F\uFF01-\uFF60]/;
  const ALLOW_RE = /Online|Lv\.?\d*|\bHP\b|\bCP\b|\bQi\b|\bVS\b|\bEsc\b|\bID\b|\bEN\b|\bUTC\b/g;
  function normalizeKey(s) {
    return String(s)
      .replace(/[\u00a0\u2000-\u200b\u202f\u3000]/g, ' ')
      // 全角 ASCII（含 （）：，％ 与全角数字）统一折成半角，避免「（黄）」与「(黄)」匹配不上
      .replace(/[\uff01-\uff5e]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); })
      .replace(/[’‘']/g, "'")
      .replace(/["“”„]/g, "'")
      .replace(/[–—−]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }
  let NORM_DICT = null;
  let LC_DICT = null;
  function buildNormDict() {
    NORM_DICT = {};
    LC_DICT = {};
    const keys = Object.keys(DICT);
    for (let i = 0; i < keys.length; i++) {
      const k = normalizeKey(keys[i]);
      if (!Object.prototype.hasOwnProperty.call(NORM_DICT, k)) NORM_DICT[k] = DICT[keys[i]];
      const lk = k.toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(LC_DICT, lk)) LC_DICT[lk] = DICT[keys[i]];
    }
  }

  function residualEnglish(s) {
    return /[A-Za-z]{2,}/.test(s.replace(ALLOW_RE, '').replace(/[\d.,%+\/·:()×》\-]+/g, ' '));
  }
  // 允许「原文里本来就有的英文」残留（玩家名、门派名等专名），只拦截新冒出来的英文
  function accept(out, src) {
    if (!out || out === src) return null;
    const rest = out.replace(ALLOW_RE, '').replace(/[\d.,%+\/·:()×》\-]+/g, ' ');
    const toks = rest.match(/[A-Za-z]{2,}/g);
    if (toks) {
      const s0 = String(src);
      for (let i = 0; i < toks.length; i++) {
        const tk = toks[i];
        if (s0.indexOf(tk) === -1) return null;                    // 原文没有 → 半译
        if (!/^[A-Z]/.test(tk)) return null;                       // 小写英文 → 半译
        if (/^[A-Z0-9]+$/.test(tk)) return null;                   // 全大写（BREAK/RAGE 这类标签）→ 半译
        if (Object.prototype.hasOwnProperty.call(DICT, tk)) return null; // 词典词没翻掉 → 半译
      }
    }
    return out;
  }

  // 短语级替换：把插值残留的英文片段（如 "伤势：Severe" 的 Severe）按词典补齐
  let PHRASE_RE = null;
  function buildPhraseRe() {
    const SKIP = { Lv: 1, lv: 1, 'Lv.': 1, x: 1, X: 1, EN: 1, VS: 1, ID: 1,
      // 这些词只在特定形态里成立（开关标签 / 被动关键词），参与短语替换会把英文句子搅坏
      On: 1, Off: 1, on: 1, off: 1,
      Swift: 1, Fury: 1, Flow: 1, Pressure: 1, Execution: 1, Rooted: 1,
      Beat: 1, beat: 1, BEAT: 1,
      Run: 1, RUN: 1, run: 1,
      Lost: 1, LOST: 1, lost: 1, Held: 1, HELD: 1, held: 1, Log: 1, LOG: 1, log: 1,   // 只在独立出现时译「行程」，避免污染英文句子   // 「节拍」只在独立出现时才成立，避免污染 "Beat 3/7" 这类句子
      SWIFT: 1, FURY: 1, FLOW: 1, PRESSURE: 1, EXECUTION: 1, ROOTED: 1 };
    const keys = Object.keys(DICT).filter(function (k) {
      if (SKIP[k]) return false;
      if (!/^[A-Za-z][A-Za-z'’ \-]*$/.test(k)) return false;
      if (k.length > 48) return false;
      // 两个字母的键只在白名单里参与短语替换（On/Off 之类会把英文句子污染成「关格挡」）
      if (k.length === 2 && !/^(Qi|HP|CP|XP|MP|Lv|VS|ID|KO)$/.test(k)) return false;
      return k.length >= 2;
    });
    keys.sort(function (a, b) { return b.length - a.length; });
    const esc = keys.map(function (k) { return k.replace(/[.*+?^?${}()|[\]\\]/g, '\\$&'); });
    // 用「前后不是字母或连字符」替代 \b：避免把 River-Guard 里的 Guard 单独换掉
    PHRASE_RE = new RegExp('(?<![A-Za-z-])(' + esc.join('|') + ')(?![A-Za-z-])', 'gi');
  }
  function phrasePass(s) {
    if (!NORM_DICT) buildNormDict();
    if (!PHRASE_RE) buildPhraseRe();
    return s.replace(PHRASE_RE, function (m) {
      if (DICT[m]) return DICT[m];
      const lc = m.toLowerCase();
      /* noop */
      if (LC_DICT && LC_DICT[lc]) return LC_DICT[lc];
      return m;
    });
  }
  function finish(out, src) {
    const t = phrasePass(out)
      .replace(/([\u4e00-\u9fff])\s*:\s*/g, '$1：')
      .replace(/([\u3000-\u303f\u4e00-\u9fff\uff00-\uffef])\s*\.\s*$/, '$1。');
    return accept(t, src);
  }

  // 半译节点：React 可能把「已译前缀 + 英文尾巴」合成一个文本节点，这里按中英边界分段再译
  const CJK_RUN = /([\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]+)/;
  function mixedPass(s) {
    if (!CJK_CHAR.test(s)) return s;
    const parts = s.split(CJK_RUN);
    let changed = false;
    const out = parts.map(function (p) {
      if (!/[A-Za-z]{3,}/.test(p)) return p;
      const t = trString(p);
      if (t) { changed = true; return t; }
      return p;
    }).join('');
    return changed ? out : s;
  }

  const TR_CACHE = new Map();
  function trString(src) {
    const key = String(src);
    if (TR_CACHE.has(key)) return TR_CACHE.get(key);
    const r = trCore(key);
    if (TR_CACHE.size < 5000) TR_CACHE.set(key, r);
    return r;
  }

  function trCore(src) {
    if (!NORM_DICT) buildNormDict();
    const s = String(src).trim();
    if (!s || !HAS_ASCII.test(s)) return null;
    if (typeof SKIP_SET !== 'undefined' && SKIP_SET[s]) return null;   // 不译名单：原样保留
    // 前导分隔符（"· xxx" / "• xxx"）单独剥离后再翻
    const lead = s.match(/^([·•])\s*(.+)$/);
    if (lead) {
      const t0 = trString(lead[2]);
      if (t0) return lead[1] + ' ' + t0;
    }
    // 括号里夹一个汉字段位字（如 "Yellow Rank（黃）"）时，去掉这个装饰再试一次
    if (/[\u3400-\u9fff][）)]|[（(][\u3400-\u9fff]/.test(s)) {
      const bare = s.replace(/\s*[（(]\s*[\u3400-\u9fff]\s*[）)]/g, '').trim();
      if (bare && bare !== s) {
        const t0 = trCore(bare);
        if (t0) return t0;
      }
    }

    if (Object.prototype.hasOwnProperty.call(DICT, s)) return DICT[s];
    // 归一化兜底：全角/半角、连字符、不间断空格、零宽字符等细微差异也能命中
    const norm = normalizeKey(s);
    if (norm !== s && NORM_DICT && Object.prototype.hasOwnProperty.call(NORM_DICT, norm)) return NORM_DICT[norm];
    // 大小写兜底：DOM 里常是全大写/全小写，而词典按 Title Case 收
    if (LC_DICT && Object.prototype.hasOwnProperty.call(LC_DICT, norm.toLowerCase())) return LC_DICT[norm.toLowerCase()];

    // 被动样式 "+N% KEYWORD: 描述" —— 关键词与描述分别查词典，避免它们参与短语替换污染英文句子
    const pm = s.match(/^\+(\d+)% ([A-Za-z][A-Za-z ]+?): (.+)$/);
    if (pm) {
      const kw = trString(pm[2]);
      const desc = trString(pm[3]);
      if (kw && desc) return '+' + pm[1] + '% ' + kw + '：' + desc.replace(/\.$/, '');
    }

    // 先整串套模板（模板常按「主句 + · 副句」组织），套不上再按分隔符拆
    const normForTpl = normalizeKey(s);
    for (let i = 0; i < TPLS.length; i++) {
      if (TPLS[i][0].test(s)) {
        const ok = finish(s.replace(TPLS[i][0], TPLS[i][1]), s);
        if (ok) return ok;
      }
      if (normForTpl !== s && TPLS[i][0].test(normForTpl)) {
        const ok = finish(normForTpl.replace(TPLS[i][0], TPLS[i][1]), s);
        if (ok) return ok;
      }
    }

    const seps = [' · ', ' — ', ' – ', ': ', '：', ' / '];
    for (let k = 0; k < seps.length; k++) {
      const sep = seps[k];
      if (s.indexOf(sep) === -1) continue;
      const parts = s.split(sep);
      let changed = false;
      const out = parts.map(function (p) {
        const t = trString(p);
        if (t) { changed = true; return t; }
        return p;
      }).join(sep === ': ' ? '：' : sep);
      if (changed) { const ok = finish(out, s); if (ok) return ok; }
    }

    for (let u = 0; u < TPLS_USER.length; u++) {
      const mm = s.match(TPLS_USER[u][0]);
      // 捕获组必须像「名字」（短、无常见虚词），否则会把整句当门派名，只译掉后缀造成半译
      // 捕获组若是数字（如 "Learn 12 techniques …"），不用做「像名字」校验
      const g1 = mm && mm[1];
      const nameLike = !g1 || !/^[A-Za-z]/.test(g1) ||
        (/^[A-Za-z][A-Za-z'’\- ]{0,39}$/.test(g1) &&
         !/\b(the|of|and|with|like|those|that|from|for|in|on|a|an)\b/i.test(g1));
      if (nameLike) {
        let out = s.replace(TPLS_USER[u][0], TPLS_USER[u][1]);
        if (out !== s) {
          // 捕获到的名字若本身可译（如门派名 Emei），替换掉；玩家自建名译不出来则原样保留
          for (let gi = 1; gi < mm.length; gi++) {
            const g = mm[gi];
            if (!g) continue;
            const tg = trString(g);
            if (tg && tg !== g) out = out.split(g).join(tg);
          }
          return out;
        }
      }
    }

    // 末尾句点回退（放在模板/整句匹配之后、逐词替换之前，避免被逐词替换抢先给出半译）
    if (/\.$/.test(s) && s.length > 3) {
      const t1 = trCore(s.slice(0, -1));
      if (t1) return t1;
    }

    // 中英混排先处理：把 CJK 之间的 ASCII 片段整体送去翻译，避免被逐词替换拆碎
    const mixed = mixedPass(s);
    if (mixed !== s) { const ok = accept(mixed, s); if (ok) return ok; }

    if (s.indexOf('${') === -1) {
      const ok = finish(s.replace(TERM_RE, function (m) { return TERMS[m] || m; }), s);
      if (ok) return ok;
    }
    return finish(s, s);
  }
  /* TR-END */

  /* --------------------------- DOM 处理 --------------------------- */
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1, KBD: 1, SAMP: 1, IFRAME: 1, CANVAS: 1, OPTION: 0 };
  const textStore = new WeakMap();
  const attrStore = new WeakMap();
  const elStore = new WeakMap();   // 元素级合译：orig -> zh
  const elTouched = new Set();     // 便于切回英文时还原

  // 元素级合译：React 常把一句话拆成多个相邻文本节点（数字、单位各占一个），
  // 逐节点翻译会翻不完整；这里把纯文本元素当整串处理一次。
  // 只对这些「静态胶囊」做整元素合译：它们由插值拼成多段、语序与中文相反，逐节点译必然错位
  const SAFE_MERGE = [
    /^MERIDIANS OPEN/i,
    /^Drills · \+1 every/i,
    /^Seclusion up to /i,
    /^Closed-Door Meditation · /i,
  ];
  function tryElement(el) {
    if (!el || el.nodeType !== 1) return;
    const prev = elStore.get(el);
    if (prev) {
      const now = el.textContent;
      if (prev.zh === now) return;      // 已是译文
      elStore.delete(el);
    }
    // 收集该元素下所有后代文本节点（插值常被渲染成多层 span）
    const texts = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    let tn;
    while ((tn = w.nextNode())) texts.push(tn);
    if (texts.length < 2) return;
    const combined = texts.map(function (n) { return n.nodeValue; }).join('');
    const trimmed = combined.trim();
    if (!trimmed || !HAS_ASCII.test(trimmed)) return;
    if (!SAFE_MERGE.some(function (re) { return re.test(trimmed); })) return;
    const t = trString(trimmed);
    if (!t) return;
    // 关键：只改文本节点的值，不重建节点。React 持有这些节点引用，
    // 一旦用 textContent 替换，下一次 diff 会 insertBefore 到已不存在的子节点上 → 崩溃。
    const nodes = texts.slice();
    const origVals = nodes.map(function (n) { return n.nodeValue; });
    elStore.set(el, { nodes: nodes, origVals: origVals, zh: t });
    elTouched.add(el);
    nodes[0].nodeValue = t;
    for (let k = 1; k < nodes.length; k++) nodes[k].nodeValue = '';
  }

  function skippable(el) {
    while (el) {
      if (el.nodeType === 1) {
        if (SKIP_TAGS[el.tagName]) return true;
        if (el.getAttribute && el.getAttribute('data-mz-skip') !== null) return true;
      }
      el = el.parentElement || el.parentNode;
    }
    return false;
  }

  function applyText(node) {
    const parent = node.parentElement;
    if (parent && skippable(parent)) return;
    if (window.__mzTrace && window.__mzTrace.length < 400) {
      const cur0 = (node.nodeValue || '').trim();
      if (cur0 && /[A-Za-z]{3,}/.test(cur0)) {
        const res0 = trString(cur0);
        window.__mzTrace.push({
          t: Math.round(performance.now()), kind: 'text', s: cur0.slice(0, 34),
          zh: res0 ? res0.slice(0, 20) : null,
          kids: parent ? parent.children.length : -1,
          stored: textStore.has(node)
        });
      }
    }
    const cur = node.nodeValue;
    if (cur === null || cur === undefined) return;
    // 单个汉字是游戏自带的图标字（稳/幻/傷…），绝对不能改写，否则会把动态状态钉死
    if (/^[\u3400-\u9fff]$/.test(cur.trim())) return;
    const rec = textStore.get(node);

    if (state.lang === 'zh') {
      // 分三种情况：
      // 1) 节点仍是我们写下的译文，且词典没变 → 什么都不做
      // 2) 节点仍是我们写下的译文，但词典升级了 → 用当初的原文重算
      // 3) 节点已被游戏改写（如状态从 STEADY 变成 WOUNDED）→ 当前内容就是新原文
      let src;
      if (rec && rec.zh === cur) {
        if (rec.sig === DICT_SIG) return;
        src = rec.orig;
      } else {
        src = cur;
      }
      const t = trString(src);
      if (t === null) { if (rec) textStore.set(node, { orig: rec.orig, zh: rec.zh, sig: DICT_SIG }); return; }
      textStore.set(node, { orig: src, zh: t, sig: DICT_SIG });
      if (node.nodeValue !== t) node.nodeValue = t;
    } else if (rec && rec.zh === node.nodeValue) {
      node.nodeValue = rec.orig;
    }
  }

  const ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];

  function applyAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    for (let i = 0; i < ATTRS.length; i++) {
      const name = ATTRS[i];
      const val = el.getAttribute(name);
      if (!val || !HAS_ASCII.test(val)) continue;
      let map = attrStore.get(el);
      if (state.lang === 'zh') {
        if (map && map[name] === val) continue;
        const t = trString(val);
        if (t === null) continue;
        if (!map) { map = {}; attrStore.set(el, map); }
        if (!(name in map)) map[name + '_orig'] = val;
        map[name] = t;
        el.setAttribute(name, t);
      } else if (map && map[name] === val) {
        el.setAttribute(name, map[name + '_orig']);
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { applyText(root); return; }
    if (root.nodeType !== 1) return;
    if (skippable(root)) return;
    if (state.lang === 'zh') {
      tryElement(root);
      const up = root.parentElement;
      if (up && !skippable(up)) tryElement(up);
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let n;
    while ((n = walker.nextNode())) {
      const pEl = n.parentElement;
      if (state.lang === 'zh' && pEl) {
        tryElement(pEl);
        if (elStore.has(pEl)) continue;   // 整元素已合译，跳过逐节点
      }
      applyText(n);
    }

    if (root.hasAttribute && ATTRS.some(function (a) { return root.hasAttribute(a); })) applyAttrs(root);
    const tagged = root.querySelectorAll('[title],[placeholder],[aria-label],[alt]');
    for (let i = 0; i < tagged.length; i++) applyAttrs(tagged[i]);
  }

  // 本帧内补扫 + 变更后 1 秒快速补扫窗口（收敛迟到文本）
  let rescanQueued = false;
  function scheduleRescan() {
    if (rescanQueued) return;
    rescanQueued = true;
    const run = function () {
      rescanQueued = false;
      if (state.lang !== 'zh') return;
      walk(document.body || document.documentElement);
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
    setTimeout(run, 0);
  }

  let fastUntil = 0, fastTimer = null;
  function kickFast() {
    fastUntil = Date.now() + 1000;
    if (fastTimer) return;
    fastTimer = setInterval(function () {
      if (Date.now() > fastUntil) { clearInterval(fastTimer); fastTimer = null; return; }
      if (state.lang === 'zh') walk(document.body || document.documentElement);
    }, 50);
  }

  /* ---------------------------- 观察器 ---------------------------- */
  const mo = new MutationObserver(function (records) {
    if (window.__mzTrace && window.__mzTrace.length < 400) {
      window.__mzTrace.push({ t: Math.round(performance.now()), kind: 'mo', n: records.length, types: records.slice(0, 4).map(function (r) { return r.type; }) });
    }
    for (let i = 0; i < records.length; i++) {
      const r = records[i];
      if (r.type === 'characterData') {
        if (state.lang === 'zh') tryElement(r.target.parentElement);
        applyText(r.target);
      } else if (r.type === 'attributes') {
        applyAttrs(r.target);
      } else {
        for (let j = 0; j < r.addedNodes.length; j++) {
          const nd = r.addedNodes[j];
          if (nd.nodeType === 3) {
            if (state.lang === 'zh') tryElement(nd.parentElement);
            applyText(nd);
          } else if (nd.nodeType === 1) {
            walk(nd);
            if (state.lang === 'zh') tryElement(nd.parentElement);
          }
        }
      }
    }
    scheduleRescan();
    kickFast();
  });

  function startObserving() {
    mo.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
    walk(document.body || document.documentElement);
    document.title = trString(document.title) || document.title;
    // 早期渲染兜底：React 首屏挂载后再补扫
    let ticks = 0;
    const timer = setInterval(function () {
      walk(document.body || document.documentElement);
      if (++ticks > 40 || !state.lang) clearInterval(timer);
    }, 400);
    // 常驻兜底：某些面板整块重绘（数字/计时每隔一会儿变），确保不会漏成英文
    setInterval(function () {
      if (document.visibilityState !== 'visible') return;
      if (state.lang !== 'zh') return;
      walk(document.body || document.documentElement);
    }, 800);
  }

  /* ---------------------------- 字形与排版 ---------------------------- */
  const CSS = [
    'html[data-mz-lang="zh"] body,html[data-mz-lang="zh"] button,html[data-mz-lang="zh"] input,html[data-mz-lang="zh"] select{',
    'font-family:"Barlow","Noto Sans SC","Source Han Sans SC","Microsoft YaHei","PingFang SC","Hiragino Sans GB",sans-serif;}',
    'html[data-mz-lang="zh"] .font-display{font-family:"Barlow Condensed","Noto Sans SC","Source Han Sans SC","Microsoft YaHei",sans-serif!important;letter-spacing:0.01em;}',
    'html[data-mz-lang="zh"] .font-glyph{font-family:"Shippori Mincho B1","Noto Serif SC","Source Han Serif SC","Songti SC","STSong",serif!important;}'
  ].join('');

  function injectStyle() {
    if (document.getElementById('murin-zh-style')) return;
    const st = document.createElement('style');
    st.id = 'murin-zh-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function setLang(lang) {
    state.lang = lang;
    document.documentElement.setAttribute('data-mz-lang', lang);
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
    if (state.lang === 'en') {
      elTouched.forEach(function (el) {
        const rec = elStore.get(el);
        if (rec) {
          for (let k = 0; k < rec.nodes.length; k++) {
            const nd = rec.nodes[k];
            if (nd && nd.parentNode === el) nd.nodeValue = rec.origVals[k];
          }
        }
        elStore.delete(el);
      });
      elTouched.clear();
    }
    walk(document.body || document.documentElement);
    document.title = state.lang === 'zh' ? (trString(document.title) || document.title) : document.title;
    refreshMenus();
  }

  /* ------------------ 语言切换：油猴菜单（不侵入游戏 UI） ------------------ */
  const MENU_IDS = [];
  function clearMenus() {
    if (typeof GM_unregisterMenuCommand === 'function') {
      while (MENU_IDS.length) {
        try { GM_unregisterMenuCommand(MENU_IDS.pop()); } catch (e) {}
      }
    } else {
      MENU_IDS.length = 0;
    }
  }
  function addMenu(label, fn) {
    if (typeof GM_registerMenuCommand !== 'function') return;
    try { MENU_IDS.push(GM_registerMenuCommand(label, fn)); } catch (e) {}
  }
  // ───────── 更新提醒（脚本猫有新版时在游戏内提示） ─────────
  const STORE_ID = '9615';
  const STORE_URL = 'https://scriptcat.org/zh-CN/script-show-page/9615';
  const LS_HINT = 'murin-zh-update-hint';
  let hintEnabled = true;
  try { hintEnabled = localStorage.getItem(LS_HINT) !== 'off'; } catch (e) {}
  let toastEl = null;

  function cmpVer(a, b) {
    const pa = String(a).split('.'), pb = String(b).split('.');
    const n = Math.max(pa.length, pb.length);
    for (let i = 0; i < n; i++) {
      const x = parseInt(pa[i] || '0', 10) || 0;
      const y = parseInt(pb[i] || '0', 10) || 0;
      if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }

  function hideUpdateToast() {
    if (toastEl && toastEl.parentNode) toastEl.parentNode.removeChild(toastEl);
    toastEl = null;
  }

  function btnStyle(bg) {
    return 'cursor:pointer;border:1px solid ' + bg + ';background:transparent;color:#e8e2d4;' +
      'padding:5px 10px;border-radius:4px;font:12px/1 inherit;';
  }

  function showUpdateToast(latest) {
    if (toastEl) return;
    const wrap = document.createElement('div');
    wrap.setAttribute('data-mz-skip', '');
    wrap.id = 'mz-update-toast';
    wrap.style.cssText = 'position:fixed;right:18px;bottom:84px;z-index:2147483600;width:330px;' +
      'background:linear-gradient(180deg,#1c1712,#12100d);border:1px solid #6b5636;border-radius:6px;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.55),inset 0 0 0 1px rgba(224,182,78,.16);' +
      'color:#e8e2d4;font:13px/1.65 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;' +
      'padding:13px 15px 12px;';

    const head = document.createElement('div');
    head.style.cssText = 'font-weight:700;color:#e0b64e;letter-spacing:.5px;margin-bottom:6px;';
    head.textContent = '汉化有新版本';

    const body = document.createElement('div');
    body.style.cssText = 'color:#c9c2b2;margin-bottom:10px;';
    body.textContent = '当前 v' + VERSION + ' · 最新 v' + latest + '。更新后可获得更完整的译文。';

    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;align-items:center;';

    const go = document.createElement('button');
    go.style.cssText = btnStyle('#8a6d33') + 'background:#8a6d33;color:#fff;font-weight:600;';
    go.textContent = '去更新';
    go.onclick = function () { try { window.open(STORE_URL, '_blank', 'noopener'); } catch (e) {} };

    const later = document.createElement('button');
    later.style.cssText = btnStyle('#4a4136');
    later.textContent = '稍后';
    later.title = '本次关闭，下次刷新仍会提醒';
    later.onclick = hideUpdateToast;

    const never = document.createElement('button');
    never.style.cssText = btnStyle('#4a4136');
    never.textContent = '不再提醒';
    never.title = '关闭更新提醒，可在脚本菜单里重新开启';
    never.onclick = function () {
      hintEnabled = false;
      try { localStorage.setItem(LS_HINT, 'off'); } catch (e) {}
      hideUpdateToast();
      refreshMenus();
    };

    row.appendChild(go); row.appendChild(later); row.appendChild(never);
    wrap.appendChild(head); wrap.appendChild(body); wrap.appendChild(row);
    document.body.appendChild(wrap);
    toastEl = wrap;
  }

  const LS_LATEST = 'murin-zh-latest';
  const CACHE_MS = 10 * 60 * 1000;

  function readLatestCache() {
    try {
      const raw = localStorage.getItem(LS_LATEST);
      if (!raw) return null;
      const o = JSON.parse(raw);
      if (o && o.v && Date.now() - (o.t || 0) < CACHE_MS) return o.v;
    } catch (e) {}
    return null;
  }
  function writeLatestCache(v) {
    try { localStorage.setItem(LS_LATEST, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  const updateStatus = { checked: false, latest: null, error: null, at: 0, shown: false };

  function checkUpdate(opts) {
    const force = !!(opts && opts.force);
    updateStatus.checked = true;
    updateStatus.at = Date.now();
    if (!hintEnabled) { updateStatus.error = 'disabled'; return updateStatus; }
    // 每次都发一次请求（JSON 只有几百字节）；缓存只在请求失败时兜底，
    // 否则「刚发版 + 10 分钟内刷新」会读到旧版本号，提示永远不出现。
    const cached = readLatestCache();
    const url = 'https://scriptcat.org/api/v2/scripts/' + STORE_ID;
    const done = function (txt) {
      try {
        const j = JSON.parse(txt);
        const latest = j && j.data && j.data.script && j.data.script.version;
        if (!latest) { updateStatus.error = 'no-version'; return; }
        updateStatus.latest = latest;
        updateStatus.error = null;
        writeLatestCache(latest);
        if (cmpVer(latest, VERSION) > 0) { showUpdateToast(latest); updateStatus.shown = true; }
      } catch (e) { updateStatus.error = 'parse: ' + e.message; }
    };
    try {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET', url: url, timeout: 8000,
          onload: function (r) { done(r.responseText); },
          onerror: function (e) {
            updateStatus.error = 'gm-xhr: ' + ((e && e.error) || 'network');
            if (cached) { updateStatus.latest = cached; if (cmpVer(cached, VERSION) > 0) { showUpdateToast(cached); updateStatus.shown = true; } }
          },
          ontimeout: function () {
            updateStatus.error = 'gm-xhr: timeout';
            if (cached) { updateStatus.latest = cached; if (cmpVer(cached, VERSION) > 0) { showUpdateToast(cached); updateStatus.shown = true; } }
          }
        });
        return updateStatus;
      }
      updateStatus.error = 'no-gm-xhr, try-fetch';
      fetch(url, { cache: 'no-store' })
        .then(function (r) { return r.text(); })
        .then(done)
        .catch(function (e) {
          updateStatus.error = 'fetch: ' + e.message;
          if (cached) { updateStatus.latest = cached; if (cmpVer(cached, VERSION) > 0) { showUpdateToast(cached); updateStatus.shown = true; } }
        });
    } catch (e) { updateStatus.error = 'throw: ' + e.message; }
    return updateStatus;
  }

  function refreshMenus() {
    if (typeof GM_registerMenuCommand !== 'function') return;
    if (typeof GM_unregisterMenuCommand === 'function') clearMenus();
    else if (MENU_IDS.length) return; // 管理器不支持注销时，只在首次注册
    addMenu((state.lang === 'zh' ? '语言：中文 ✓ → 切换为 English' : 'Language: English ✓ → 切换为中文') + ' ｜ v' + VERSION, function () {
      setLang(state.lang === 'zh' ? 'en' : 'zh');
    });
    addMenu('重新扫描当前界面（补翻新出现的内容）', function () {
      walk(document.body || document.documentElement);
    });
    addMenu('强制重译当前界面（清空翻译缓存后重算）', function () {
      forceRetranslate();
    });
    addMenu('把某个名字加入「不译名单」（玩家名与 NPC 撞车时用）', function () {
      const name = (typeof prompt === 'function') ? prompt('输入要原样保留的名字（例如你自己的角色名或门派名）：') : null;
      if (name) {
        const trimmed = addSkip(name);
        const zh = DICT[trimmed];
        if (zh) restoreByValue(zh, trimmed);
        walk(document.body || document.documentElement);
      }
    });
    addMenu('清空「不译名单」', function () { clearSkip(); walk(document.body || document.documentElement); });
    addMenu('版本更新提醒：' + (hintEnabled ? '开 ✓ → 关闭' : '关 → 开启'), function () {
      hintEnabled = !hintEnabled;
      try { localStorage.setItem(LS_HINT, hintEnabled ? 'on' : 'off'); } catch (e) {}
      if (!hintEnabled) hideUpdateToast(); else checkUpdate();
      refreshMenus();
    });
  }
  // 清掉「已翻译过」的记录并整体重算：用于修复早期版本留下的半译/冻结文本
  function forceRetranslate() {
    try {
      const root = document.body || document.documentElement;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      let n;
      while ((n = w.nextNode())) {
        const rec = textStore.get(n);
        if (rec && rec.zh === n.nodeValue && rec.orig) n.nodeValue = rec.orig;  // 先还原成原文
      }
      textStore.clear && textStore.clear();
      walk(root);
    } catch (e) {}
  }

  function bindHotkey() {
    document.addEventListener('keydown', function (e) {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const k = (e.key || '').toLowerCase();
      if (k === 'l') { setLang(state.lang === 'zh' ? 'en' : 'zh'); e.preventDefault(); }
      else if (k === 'r') { walk(document.body || document.documentElement); e.preventDefault(); }
    }, true);
  }




  /* ----------------------------- 启动 ----------------------------- */
  loadSkip();
  let saved = 'zh';
  try { saved = localStorage.getItem(LS_KEY) || 'zh'; } catch (e) {}
  state.lang = saved === 'en' ? 'en' : 'zh';

  const VERSION = '2.9.22';
  DICT_SIG = VERSION + ':' + Object.keys(DICT).length;
  const BOOT_AT = (typeof performance !== 'undefined' && performance.now) ? Math.round(performance.now()) : -1;
  const API = {
    version: VERSION,
    bootAt: BOOT_AT,
    dict: DICT, terms: TERMS, templates: TPL_RAW, translate: trString,
    get lang() { return state.lang; }, setLang: setLang, toggle: function () { setLang(state.lang === 'zh' ? 'en' : 'zh'); },
    rescan: function () { walk(document.body); },
    addSkip: addSkip, clearSkip: clearSkip, get skipList() { return Object.keys(SKIP_SET); },
    checkUpdate: function () { return checkUpdate({ force: true }); },
    forceRetranslate: forceRetranslate,
    get updateStatus() { return updateStatus; },
    get hintEnabled() { return hintEnabled; }
  };
  window.__murinZH = API;
  // 脚本管理器带 @grant 时脚本跑在沙箱里，控制台（页面上下文）拿不到 window.__murinZH
  try {
    if (typeof unsafeWindow !== 'undefined' && unsafeWindow) unsafeWindow.__murinZH = API;
  } catch (e) {}

  function boot() {
    try {
      console.log('%c武林世界汉化 v' + VERSION + ' 已加载（词典 ' + Object.keys(DICT).length + ' 条）', 'color:#e0b64e;font-weight:700');
    } catch (e) {}
    injectStyle();
    document.documentElement.setAttribute('data-mz-lang', state.lang);
    startObserving();
    refreshMenus();
    bindHotkey();
    setTimeout(function () {
      checkUpdate();
      if (updateStatus.error && updateStatus.error !== 'disabled') {
        try { console.warn('[murin-zh] 更新检查未完成：' + updateStatus.error + '（可用 __murinZH.checkUpdate() 手动重试）'); } catch (e) {}
      }
    }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
