#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;
uniform sampler2D uIce, uWet, uFlow, uFeed;
uniform vec2 uCanvas, uAim, uTilt, uHandCenter;
uniform float uSpan, uRoll, uOpen, uPinch, uPhase, uReflect, uMirror;
uniform vec3 uDrops[6];

mat2 rotation(float a) {
  float c=cos(a), s=sin(a);
  return mat2(c,s,-s,c);
}
float square(float x) { return x*x; }



vec3 specimen(vec2 p, float focusBias) {
  vec2 rel=p-vec2(.49,.508);
  float radius=length(rel);
  p-=rel * ((uOpen-.5)*.10) * smoothstep(.04,.36,radius);
  vec2 uv=clamp(p,.001,.999);
  vec4 flow=(texture(uFlow,uv)*255.-128.)*(.045/127.);
  float contour=(.51-p.x)*1.5+(p.y-.5)*.53+.055*sin(16.*p.y+6.*p.x);
  float front=.74*uPinch-.27*uOpen+.08*sin(uPhase);
  float wet=.29+.71*smoothstep(-.19,.19,front-contour);
  float plane=abs(dot(rel,vec2(-.37,.93))+.065*sin(uPhase+.3)+.075*uTilt.y);
  float mip=focusBias+.95*smoothstep(.14,.49,plane);
  vec3 ice=texture(uIce,uv-flow.rg*wet,mip).rgb;
  vec3 water=texture(uWet,uv-flow.ba*(1.-wet),mip).rgb;
  vec3 color=mix(ice,water,wet);
  float shine=smoothstep(.29,.83,dot(color,vec3(.24,.65,.11)));
  float band=dot(rel,vec2(.60,-.80))+.115*sin(uPhase)+.11*uTilt.x+.07*uPinch;
  color+=vec3(.033,.041,.047)*shine*exp(-band*band*170.);
  vec2 outside=max(vec2(0.),max(-p,p-1.));
  return mix(color,vec3(.050,.069,.081),smoothstep(0.,.17,length(outside)));
}



struct Surface { float distanceToEdge; vec2 gradient; float radius; };
Surface dropsAt(vec2 p) {
  Surface s=Surface(2.,vec2(0.,1.),.04);
  for(int i=0;i<6;i++) {
    vec3 drop=uDrops[i];
    vec2 delta=p-drop.xy;
    float sag=clamp(delta.y/drop.z,-1.,1.);
    vec2 q=vec2(delta.x*(1.-.071*sag)+.045*sin(float(i)+.8)*delta.y,
                delta.y*(1.07+.038*cos(float(i))));
    float len=max(.00001,length(q));
    float d=len-drop.z;
    vec2 normal=(q/len)*vec2(1.,1.10);
    float blend=min(.016, .38*min(s.radius,drop.z));
    float h=clamp(.5+.5*(s.distanceToEdge-d)/blend,0.,1.);
    s.distanceToEdge=mix(s.distanceToEdge,d,h)-blend*h*(1.-h);
    s.gradient=mix(s.gradient,normal,h);
    s.radius=mix(s.radius,drop.z,h);
  }
  return s;
}

void main() {
  vec2 plane=(vUv-.5)*uCanvas/min(uCanvas.x,uCanvas.y);
  vec2 p=uAim+rotation(uRoll)*plane*uSpan;
  vec3 dry=specimen(p,0.);
  Surface surface=dropsAt(p);
  float radius=surface.radius;
  float d=surface.distanceToEdge/radius;
  float pixel=uSpan/min(uCanvas.x,uCanvas.y)/radius;
  float rimFacing=dot(surface.gradient,vec2(.66,.75));
  float shadow=exp(-max(d,0.)*5.8)*(.085+.23*max(rimFacing,0.));
  vec3 ground=dry*(1.-shadow);
  float caustic=exp(-square((d-.10)/.115))*square(max(rimFacing,0.));
  ground+=vec3(.065,.087,.099)*caustic;
  if(d>=pixel*1.45) {outColor=vec4(ground,1.); return;}

  float radial=clamp(1.+d,0.,1.);
  float crown=sqrt(max(.002,1.-radial*radial));
  vec3 normal=normalize(vec3(surface.gradient*radial*.83, crown+.10));
  vec3 ray=refract(vec3(0.,0.,-1.),normal,1./1.333);
  vec2 bend=ray.xy/max(.16,-ray.z)*radius*(.97+1.09*crown);
  vec2 focus=p+bend;
  vec3 transmitted=specimen(focus,-.60);
  float fringe=.009*radial*radial;
  transmitted.r=mix(transmitted.r,specimen(focus+bend*fringe,-.55).r,.38);
  transmitted.b=mix(transmitted.b,specimen(focus-bend*fringe,-.55).b,.38);
  transmitted*=vec3(.96,.988,1.);


  vec2 envUv=uHandCenter+vec2((uMirror>.5?-1.:1.)*(-normal.x)*.37,-normal.y*.46);
  vec3 hand=texture(uFeed,clamp(envUv,0.,1.)).rgb;
  float handLight=dot(hand,vec3(.26,.59,.15));
  transmitted+=uReflect*(.035+.13*radial)*mix(vec3(handLight)*vec3(.80,.93,1.),hand,.23);



  vec2 lamp=vec2(-.39+.10*uTilt.x,-.45+.08*uTilt.y);
  vec2 off=rotation(-.54)*(normal.xy-lamp);
  float box=exp(-pow(abs(off.x)/.22,4.)-pow(abs(off.y)/.052,2.));
  vec2 spot=(normal.xy-vec2(.43,.28))*vec2(1.,1.7);
  float kick=exp(-dot(spot,spot)*270.);
  float grazing=pow(1.-clamp(normal.z,0.,1.),3.);
  vec3 environment=mix(vec3(.055,.073,.083),vec3(.65,.77,.84),
                       smoothstep(-.2,.85,-normal.y-.44*normal.x));
  vec3 water=mix(transmitted,environment,.028+.77*grazing);
  water+=vec3(.83,.92,.96)*box*.74+vec3(.73,.79,.80)*kick*.33;
  float glint=exp(-square((d+.042)/.038))*pow(max(-rimFacing,0.),3.);
  water+=vec3(.28,.35,.40)*glint;
  water*=1.-.20*exp(-square((d+.115)/.056))*max(rimFacing,0.);
  outColor=vec4(mix(water,ground,smoothstep(-pixel,pixel,d)),1.);
}
