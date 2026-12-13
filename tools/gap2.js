const fs=require('fs');
const a=JSON.parse(fs.readFileSync('build/gap.json','utf8'));
function noisy(s){
  if(/[<>]/.test(s)) return true;
  if(/class=|aria-|style=|viewBox|stroke-|fill=/.test(s)) return true;
  if(/Matrix3|Matrix4|Object3D|geometry|Geometry|morphTarget|BufferAttribute|THREE|WebGL|shader|Shader|texture|Texture|render|Render|camera|Camera|uniform|varying|precision|#if|#endif|USE_|diffuseColor|LightProbe|Keyframe|PropertyBinding|Interpolant|Raycaster|ImageUtils|Layers|Curve|Sprite|SkinnedMesh|Bone|UniformsUtils|Scene/i.test(s)) return true;
  if(/^(\.|,|\)|\}|\]|;)/.test(s)) return true;
  if(/\$\{|=>|function\(|return\(|new [A-Z]/.test(s)) return true;
  if(/^(Route|Unable|Invalid|Unsupported|Unknown|missing|not |Cannot|Can not|Did|Failed|Error:)/.test(s)) return true;
  if(s.length<3) return true;
  return false;
}
const kept=a.filter(s=>!noisy(s));
fs.writeFileSync('build/gap2.json',JSON.stringify(kept,null,1));
fs.writeFileSync('build/gap2.txt',kept.join('\n'));
console.log('kept',kept.length);
