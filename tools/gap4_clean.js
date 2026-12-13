const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('build/gap4.json','utf8'));
const NOISE=/^(THREE\.|WebGL|BufferGeometry|PropertyBinding|InterleavedBuffer|UniformsUtils|LineSegments|DepthTexture|ImageUtils|Sprite|WebXR|Material:|Color:|KeyframeTrack|Raycaster|Stack trace|Fetch related|Route |Async |unsupported |keyframe |\. )/;
const WORD=/geometry|Geometry|BufferAttribute|morphTarget|morphAttributes|WebGL|shader|Shader|texture|Texture|renderTarget|uniform|Uniforms|framebuffer|vertex|fragment/i;
const keep=arr.filter(s=>!NOISE.test(s)&&!WORD.test(s));
fs.writeFileSync('build/gap4_clean.json',JSON.stringify(keep,null,1));
console.log('clean',keep.length);
console.log(keep.join('\n').slice(0,3000));