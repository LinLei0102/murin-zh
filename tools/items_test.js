const {trString}=require('../build/trtest.js');
const cs=['1/3 tiers','2× Heavenly Snow Lotus 汤药','2× Herbal 汤药','2× Lesser 少林 灵药','2× Thousand-Year Ginseng 汤药','2× Tiger Bone 汤药',"Arts' 阴/阳",'Works in full once equipped; its tiers open with your Realm.','长袍：River-格挡 Coat. 更换','长袍：River-Guard Coat. 更换'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);