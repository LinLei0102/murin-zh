const fs=require('fs');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const u=[...new Set(lits.map(l=>l.raw))];
const show=(title,arr,n=60)=>{console.log('--- '+title+' ('+arr.length+') ---');console.log(arr.slice(0,n).join('\n'))};
show('json/data refs', u.filter(s=>/\.json|\/data\/|data:application/i.test(s)&&s.length<120));
show('registry samples', u.filter(s=>/^[A-Z][a-z]+ ?[a-z]*:/.test(s)||/Form:|kata|Stance|Parry|Dodge|Guard|Counter/.test(s)&&s.length<90).slice(0,50));
show('short titlecase words', u.filter(s=>/^[A-Z][a-zA-Z' -]{2,28}$/.test(s)).slice(0,80));
