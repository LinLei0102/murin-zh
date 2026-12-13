const fs=require('fs');
const {trString}=require('../build/trtest.js');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const ENG=/^(THREE\.|WebGL|BufferGeometry|PropertyBinding|InterleavedBuffer|UniformsUtils|LineSegments|DepthTexture|ImageUtils|Sprite|WebXR|Material|Color|KeyframeTrack|Raycaster|Stack trace|Texture|Shader|Object3D|Matrix|Vector|Quaternion|Euler|Curve|Animation|Loader|Clock|Box3|Plane|Sphere|Frustum|Camera|Scene|RenderTarget|ShadowMap)/;
const ENGINE_WORD=/geometry|Geometry|material|Material|attribute|Attribute|shader|Shader|texture|Texture|buffer|Buffer|vertex|Vertex|uniform|Uniform|render|Render|GL_|gl_|vec[234]|float |precision|depth|Depth|light|Light|fog|Fog|morph|Morph|bone|Bone|skin|Skin|matrix|Matrix|fragment|Fragment/;
const out=new Set();
for(const l of lits){
  const s=l.raw.trim();
  if(s.length<10||s.length>300) continue;
  if(ENG.test(s)) continue;
  if(ENGINE_WORD.test(s)) continue;
  if(/[{}<>#]|=>|===|\$\{|\\n|\\t/.test(s)) continue;
  const plainLower=s.split(/\s+/).filter(w=>/^[a-z]{2,}$/.test(w)).length;
  if(plainLower<3) continue;
  if(trString(s)!==null) continue;
  out.add(s);
}
const arr=[...out].sort((a,b)=>b.length-a.length);
fs.writeFileSync('build/gap3.json',JSON.stringify(arr,null,1));
console.log('real gaps',arr.length);
console.log(arr.join('\n'));