/** Sombreadores del valle: terreno, curvas de nivel, rio y cielo. */
const SKY_FN = 'uniform vec3 uTop,uHor;vec3 sky(vec3 r){' +
  'float up=clamp(r.y*1.9,0.,1.);vec3 c=mix(uHor,uTop,pow(up,.6));return c;}';

export const VS_SKY = '#version 300 es\nin vec2 p;out vec2 v;void main(){v=p;gl_Position=vec4(p,.9999,1.);}';
export const FS_SKY = '#version 300 es\nprecision highp float;in vec2 v;out vec4 o;' +
  'uniform vec3 uR,uU,uF;uniform vec2 uLens;' + SKY_FN +
  'void main(){o=vec4(sky(normalize(uF+uR*v.x*uLens.x+uU*v.y*uLens.y)),1.);}';

export const VS = '#version 300 es\nprecision highp float;in vec2 p;' +
  'uniform vec3 uCam,uR,uU,uF;uniform vec2 uLens;out vec3 vP,vN;out float vD;' +
  'float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}' +
  'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);' +
  'return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}' +
  'float river(float z){return 9.*sin(z*.035)+4.*sin(z*.013+1.);}' +
  'float height(vec2 q){float d=abs(q.x-river(q.y));float w=smoothstep(2.,46.,d);' +
  'float n=ns(q*.055+40.)*.6+ns(q*.12+90.)*.28+ns(q*.27+10.)*.12;' +
  'return w*(5.+34.*n)+smoothstep(1.,9.,d)*n*3.;}' +
  'void main(){float h=height(p);float e=.35;' +
  'vN=normalize(vec3(h-height(p+vec2(e,0)),e,h-height(p+vec2(0,e))));' +
  'vP=vec3(p.x,h,p.y);vD=abs(p.x-river(p.y));vec3 q=vP-uCam;' +
  'float z=dot(q,uF);gl_Position=vec4(dot(q,uR)/uLens.x,dot(q,uU)/uLens.y,(z*300.5-300.)/299.5,z);}';

export const FS = '#version 300 es\nprecision highp float;in vec3 vP,vN;in float vD;out vec4 o;' +
  'uniform vec3 uCam,uGround,uLine;uniform float uBuild,uReveal;' + SKY_FN +
  'void main(){vec3 q=vP-uCam;float dist=length(q);vec3 n=normalize(vN);' +
  'float light=clamp(dot(n,normalize(vec3(-.55,.6,-.5))),0.,1.);' +
  'vec3 lit=uGround*(.62+.65*light);vec3 c=mix(uGround*(.8+.25*light),lit,uBuild);' +
  'float k=vP.y/1.5;float w=fwidth(k);float l=1.-smoothstep(.5,1.5,abs(fract(k-.5)-.5)/max(w,1e-4));' +
  'l*=1.-smoothstep(.25,.7,w);' +
  'l*=smoothstep(0.,6.,uReveal*75.-vD)*smoothstep(1.5,2.6,vD);' +
  'c=mix(c,uLine,l*mix(.8,.38,uBuild));' +
  'float r=1.-smoothstep(1.,1.5,vD);c=mix(c,mix(uLine,uHor,.35),r*.85*smoothstep(0.,.1,uReveal));' +
  'float fog=1.-exp(-pow(dist/105.,2.2));' +
  'o=vec4(mix(c,sky(vec3(0.,clamp(q.y/dist,0.,1.),0.)),fog),1.);}';
