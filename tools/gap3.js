const fs=require('fs');
const {trString}=require('../build/trtest.js');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const ENGINE=/THREE\.|WebGL|BufferGeometry|Material|PropertyBinding|InterleavedBuffer|UniformsUtils|LineSegments|DepthTexture|KeyframeTrack|Raycaster|Object3D|Matrix|Color:|Texture|Renderer|Program|Shader|AnimationMixer|Loader|Clock|Curve|Euler|Quaternion|Vector[234]|Float32|Int32|MorphTarget|Skeleton|Bone|Layers|Sprite|PMREM|ShadowMap|RenderTarget|Framebuffer|Uniform/;
function bad(s){
  if(ENGINE.test(s)) return true;
  if(/[{}<>]|=>|===|!==|function\s|\.map\(|\.filter\(|\$\{|\\n|\\t/.test(s)) return true;
  if(/\b(var|let|const|return|typeof|await|async|class|super|this)\b/.test(s)) return true;
  if(/^[a-z.]+[A-Za-z]*[.:=]/.test(s)) return true;
  if(/;\s*$/.test(s)) return true;
  return false;
}
function sentence(s){
  const t=s.trim();
  if(t.length<10||t.length>260) return false;
  const words=t.split(/\s+/).filter(w=>/[A-Za-z]{2,}/.test(w));
  if(words.length<3) return false;
  const capStart=/^[A-Z(\u2190\u2014]/.test(t);
  const hasPunct=/[.:!?\u2014\u201c]/.test(t);
  if(!capStart && !(words.length>=5 && hasPunct)) return false;
  if(bad(t)) return false;
  if(/\.(js|css|webp|png|json)$/i.test(t)) return false;
  return true;
}
const out=new Set();
for(const l of lits){
  const s=l.raw.trim();
  if(!sentence(s)) continue;
  if(trString(s)!==null) continue;
  out.add(s);
}
const arr=[...out].sort((a,b)=>b.length-a.length);
fs.writeFileSync('build/gap3.json',JSON.stringify(arr,null,1));
console.log('candidates',arr.length);
console.log(arr.join('\n'));