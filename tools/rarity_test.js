const {trString}=require('../build/trtest.js');
for(const s of ['Higher rarity is not immediate power: the art comes in with fewer Forms until Mastery rises.']) console.log((trString(s)||'MISS'));