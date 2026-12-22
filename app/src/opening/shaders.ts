// The small programs that run on the graphics card: the paper, the wooden floor, and the light on both.
import { REST, SLICES, STEPS, SUN } from './roll';

export const TILE = 640; // one piece of paper texture covers this many pixels of the window, then repeats

// a sheet that has been rolled up for years is never quite even: slow dents, as height and as slope
const DENTS = `uniform vec2 size; uniform float worn;
vec3 dents(vec2 t){ vec2 q=t*size; vec3 d=vec3(0.);
  const vec4 w[5]=vec4[5](vec4(.0171,.0062,.3,.42),vec4(-.0093,.0147,1.9,.40),vec4(.0302,-.0118,4.1,.20),vec4(.0066,.0263,2.6,.26),vec4(.0415,.0191,5.2,.11));
  for(int i=0;i<5;i++){ float a=dot(w[i].xy,q)+w[i].z; d+=w[i].w*vec3(sin(a),cos(a)*w[i].xy); } return d*worn; }`;
export const TABLE_VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 at; uniform mat4 view; uniform float wide;
out vec3 p; out vec2 t; out float sunny; out vec4 m;
void main(){ p=vec3(at*wide,0.); t=vec2(0.); sunny=1.; m=vec4(0.); gl_Position=view*vec4(p,1.); }`;
export const SHEET_VS = `#version 300 es
precision highp float; precision highp sampler2D;
layout(location=0) in vec2 uv; uniform mat4 view; uniform sampler2D shape; ${DENTS}
invariant gl_Position; out vec3 p; out vec2 t; out float sunny; out vec4 m;
void main(){ float q=uv.x*${SLICES}., i=min(floor(q),${SLICES - 1}.); ivec2 a=ivec2(int(i),int(uv.y*${STEPS}.+.5)), one=ivec2(1,0), half_=ivec2(${SLICES + 1},0);
  vec4 at=mix(texelFetch(shape,a,0),texelFetch(shape,a+one,0),q-i); m=mix(texelFetch(shape,a+half_,0),texelFetch(shape,a+half_+one,0),q-i);
  p=at.xyz+vec3(0.,m.xy)*dents(uv).x; p.z=max(p.z,.6); t=uv; sunny=at.w; gl_Position=view*vec4(p,1.); }`;

const LIGHT = `#version 300 es
precision highp float; precision highp sampler2D;
in vec3 p; in vec2 t; in float sunny; in vec4 m; out vec4 o;
uniform sampler2D shade; uniform vec2 reach, lamp; uniform float skew, unit, mood; uniform vec3 eye; ${DENTS}
const vec3 sun=normalize(vec3(${SUN.join(',')}));
const float KEY=.68, SKY=.32;
vec3 linear(vec3 c){ return c*(c*(c*.305306011+.682171111)+.012522878); }
vec3 screen(vec3 c){ c=clamp(c,0.,1.); return max(1.055*pow(c,vec3(.416666667))-.055,0.); }
float grain(vec2 q){ return fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715)))); }
// what the roll takes from a spot that lies flat: x is sunlight, y is open sky
vec2 lost(vec3 q){
  vec3 s=texture(shade,vec2((q.y+skew*q.x/size.x*size.y-reach.x)/(reach.y-reach.x),.5)).xyz;
  float high=max(s.z,1.), half_=size.x*.5, x=q.x+high*.55*sun.x/sun.z, blur=high*.14+1.;
  s.x*=1.-smoothstep(half_-blur,half_+blur,abs(x));
  s.y*=1.-.5*smoothstep(half_-high*.8,half_,abs(q.x))-.5*smoothstep(half_,half_+high*.8,abs(q.x));
  return s.xy;
}
// a pool of lamplight on the table, brightest over the map
float pool(vec3 q){ vec2 d=(q.xy-lamp)/unit*vec2(.72,.95); return 1./(1.+.55*pow(dot(d,d),1.25)); }
vec3 finish(vec3 c){ return screen(c)+(grain(gl_FragCoord.xy)-.5)/255.; }
`;

export const SHEET_FS = `${LIGHT}
uniform sampler2D front, back, paper, wear; uniform float flat_;
void main(){
  vec3 n=normalize(vec3(0.,m.x,m.y)), along=vec3(0.,-n.z,n.y), v=normalize(eye-p);
  bool face=gl_FrontFacing&&(m.z>.6||dot(n,v)>.14); if(!face) n=-n; // on the very outline of the roll, never show its dark inside
  vec3 c=linear((face?texture(front,t):texture(back,t)).rgb);
  // the paper itself: tooth and fibres close by, creases and stains across the whole sheet
  vec2 q=t*size; vec4 a=texture(paper,q/${TILE}.), w=texture(wear,t); float cloud=texture(paper,q.yx/${TILE}.*.29+.37,1.5).b, much=worn*(face?.72:1.);
  vec2 slope=(a.xy-.5)*.40*much+(w.xy-.5)*.34*much+dents(t).yz*(face?1.:-1.);
  vec3 bumpy=normalize(n-slope.x*vec3(1.,0.,0.)-slope.y*along);
  float ink=1.-smoothstep(.10,.50,dot(c,vec3(.3,.55,.15)));
  c=mix(c,linear(vec3(.88,.80,.65)),much*ink*(.05+.30*smoothstep(.36,.22,a.a)*smoothstep(.35,.65,cloud)+.20*w.b)); // ink sits on the high spots only
  c*=1.+much*((a.b-.5)*.44+(a.a-.5)*.20+(cloud-.5)*.34-.10*w.b);
  c*=mix(vec3(1.),vec3(.80,.63,.40),w.a*much);
  float low=1.-smoothstep(-2.,10.,q.y-flat_-skew*(t.x-.5)*size.y), open=(face?m.z:1.)*m.w;
  vec2 gone=face?lost(p)*low:vec2(0.);
  float x=(dot(bumpy,sun)+.24)/(sun.z+.24), direct=(x+sqrt(x*x+.03))/2.01489*sunny*(1.-gone.x)*(.35+.65*m.w);
  // paper lets a little light through where the sun is on its other side
  float through=max(-dot(n,sun),0.)/sun.z*.10*(face?m.w:0.);
  float dark=1.-.7*max(-n.z,0.)*exp(-max(p.z-${REST}.,0.)/(size.y*.022)); // the table takes the light from the roll's underside
  vec3 sky=mix(vec3(.80,.52,.35),vec3(1.),.5+.5*bumpy.z)*open*(1.-gone.y)*dark;
  c*=KEY*(direct+through)+SKY*sky;
  c+=vec3(1.,.93,.80)*pow(1.-max(dot(bumpy,v),0.),3.)*.050*much*sky; // loose fibres catch light at the rim
  c*=mix(1.,pool(p),mood);
  vec2 e=min(t,1.-t)*size; float rim=min(e.x,e.y); c*=face?mix(.80,1.,smoothstep(0.,2.4,rim)):mix(1.32,1.,smoothstep(.7,2.1,rim)); // the cut edge
  o=vec4(finish(c),1.);
}`;

// only how far away the sheet is, so that hidden layers of the roll are never coloured in
export const DEPTH_FS = `#version 300 es
precision mediump float; out vec4 o; void main(){ o=vec4(0.); }`;

const NOISE = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 t; out vec4 o;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 hash2(vec2 p){ return vec2(hash(p),hash(p+71.3)); }
float noise(vec2 p,vec2 size){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); vec2 a=mod(i,size), b=mod(i+1.,size);
  return mix(mix(hash(a),hash(vec2(b.x,a.y)),f.x),mix(hash(vec2(a.x,b.y)),hash(b),f.x),f.y); }
float layer(vec2 q,float s){ return noise(q*s,vec2(s)); }
float free(vec2 p){ return noise(p,vec2(4096.)); }`;

// one piece of paper: slope across and along, tone, height
export const PAPER_FS = `${NOISE}
uniform sampler2D fibre;
float high(vec2 q){ return layer(q,307.)*.24+layer(q+.37,173.)*.24+layer(q+.11,79.)*.17+layer(q+.7,23.)*.16+texture(fibre,q).r*.13+layer(q+.53,449.)*.09; }
void main(){
  float e=.0009, h=high(t); vec2 slope=vec2(high(t+vec2(e,0.))-high(t-vec2(e,0.)),high(t+vec2(0.,e))-high(t-vec2(0.,e)));
  vec3 f=texture(fibre,t).rgb;
  float tone=.5+(layer(t+.2,9.)-.5)*.30+(layer(t+.5,31.)-.5)*.26+(layer(t+.8,83.)-.5)*.16+f.r*.12-f.g*.42-f.b*.75;
  o=vec4(clamp(slope*1.9+.5,0.,1.),clamp(tone,0.,1.),h);
}`;

// what years of handling did to the whole sheet: soft facets as in paper that was crumpled a little, creases, stains
export const WEAR_FS = `${NOISE}
uniform vec2 size;
vec3 facets(vec2 p){ vec2 i=floor(p), sum=vec2(0.); float all=0., d1=9., d2=9.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=i+vec2(x,y), c=g+.15+.7*hash2(g); float d=length(p-c), w=exp(-24.*d); sum+=w*(hash2(g+17.)-.5); all+=w; if(d<d1){ d2=d1; d1=d; } else d2=min(d2,d); }
  return vec3(sum/all,exp(-(d2-d1)*30.)); }
void main(){
  vec2 q=t*size, sway=vec2(free(q/90.),free(q/90.+40.))*34.+vec2(free(q/23.+9.),free(q/23.+70.))*7.;
  vec3 a=facets((q+sway)/vec2(300.,150.)), b=facets((q+sway*1.4)/vec2(118.,74.)+31.);
  float seen=smoothstep(.50,.80,free(q/110.+5.)), fine=smoothstep(.56,.82,free(q/70.+25.));
  vec2 slope=a.xy*.30+b.xy*(.10+.22*fine);
  float crease=a.z*seen*.8+b.z*fine*.6;
  vec2 e=min(t,1.-t)*size; float edge=min(e.x,e.y), ragged=free(q/38.)*.6+free(q/11.)*.4;
  float stain=.75*exp(-edge/(7.+26.*ragged))+.42*smoothstep(.56,.86,free(q/190.+3.))*(.5+.5*free(q/30.))+.30*smoothstep(.80,.93,free(q/13.+60.))*smoothstep(.55,.8,free(q/140.+12.));
  o=vec4(clamp(slope+.5,0.,1.),clamp(crease,0.,1.),clamp(stain,0.,1.));
}`;

// eight different boards, each a cut through its own log: the colour, and how the surface leans
const BOARDS = 8, ROWS = 5.2, LONG = 2.3; // boards per window height, and their length in window heights
export const WOOD_FS = `${NOISE}
void main(){
  float n=floor(t.y*${BOARDS}.), v=fract(t.y*${BOARDS}.), id=n*13.7+2.; vec2 at=vec2(t.x*${LONG},(v-.5)/${ROWS}), was=at;
  // knots push the grain aside
  float knot=0., halo=0., eye_=0.;
  for(float i=0.;i<2.;i++){ float has=step(hash(vec2(id,i+5.)),.27); vec2 k=vec2(.25+1.8*hash(vec2(id,i)),(hash(vec2(id,i+2.))-.5)*.11), d=at-k; float big=.0065+.0085*hash(vec2(id,i+9.));
    d+=(vec2(free(at*70.+i),free(at*70.+9.+i))-.5)*big*.55; float push=exp(-(d.x*d.x/(big*big*46.)+d.y*d.y/(big*big*9.)));
    at.y-=d.y*.86*push*has; float r=length(d/vec2(1.45,1.)); knot=max(knot,has*(1.-smoothstep(big*.82,big*1.06,r))); halo=max(halo,has*exp(-r*r/(big*big*3.6))); eye_+=has*r; }
  // the rings of the log, cut nearly along its length: arches in some boards, straight lines in others
  float arch=step(hash(vec2(id,31.)),.62), off=arch>.5?(hash(vec2(id,32.))-.5)*.09:(hash(vec2(id,33.))<.5?-1.:1.)*(.17+.12*hash(vec2(id,34.)));
  float deep=.015+(hash(vec2(id,35.))-.4)*.050*at.x+.085*(free(vec2(at.x*1.15+id,id))-.5)+.022*(free(vec2(at.x*4.1+id,7.))-.5);
  vec2 cut=vec2(at.y-off+.030*(free(vec2(at.x*1.7,id+4.))-.5),deep*(arch>.5?1.:.6));
  float R=length(cut)+.0100*(free(vec2(at.x*2.6+id,at.y*26.))-.5)+.0034*(free(vec2(at.x*9.+id,at.y*95.))-.5)+.0010*(free(vec2(at.x*34.,at.y*320.+id))-.5);
  R=mix(R,eye_*.9,knot);
  float wide=.0088+.0040*hash(vec2(id,36.)), ring=R/wide+.55*free(vec2(R/wide*.35,id)), k=floor(ring), f=fract(ring), strong=.30+.70*hash(vec2(k,id));
  float late=(.35*smoothstep(.10,.88,f)+.65*smoothstep(.55,.90,f))*(1.-smoothstep(.91,.99,f))*strong, early=1.-smoothstep(.0,.42,f);
  // fibres, pores and slow changes of tone, all stretched along the board
  float x=was.x, y=at.y*${ROWS}+.5;
  float fibre=free(vec2(x*13.+id*3.,y*210.))*.36+free(vec2(x*31.+id,y*430.))*.40+free(vec2(x*6.,y*88.+id))*.24;
  float pore=smoothstep(.73,.90,free(vec2(x*62.+id,y*300.)))*(.25+.75*early)*smoothstep(.25,.65,free(vec2(x*3.+id,y*9.)));
  float streak=free(vec2(x*1.3+id,y*6.))*.55+free(vec2(x*4.2,y*19.+id))*.45, ray=smoothstep(.80,.96,free(vec2(x*24.+id,y*64.)))*(1.-late);
  vec3 c=mix(vec3(.560,.375,.250),vec3(.455,.290,.185),streak);
  c=mix(c,vec3(.270,.148,.088),late*.74); c*=.66+.68*fibre; c*=1.-.52*pore; c+=vec3(.060,.045,.030)*ray;
  c=mix(c,c*vec3(.66,.55,.48),halo*.75); c=mix(c,mix(vec3(.235,.120,.066),vec3(.090,.046,.028),max(smoothstep(.45,.9,f),smoothstep(.006,.0135,eye_)*.8))*(.7+.6*free(at*420.)),knot*.94);
  float h=.20*fibre+.07*late-.42*pore-.10*knot;
  o=vec4(clamp(c,0.,1.),clamp(.5+dFdy(h)*2.5,0.,1.)); // the last number: how the surface leans across the board
}`;

export const TABLE_FS = `${LIGHT}
uniform sampler2D wood; uniform vec4 lying; uniform float raised; uniform vec3 tube;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float slow(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y); }
float inside(vec2 q,float b){ vec2 d=smoothstep(-b,b,q-lying.xy)*smoothstep(-b,b,lying.zw-q); return d.x*d.y; }
void main(){
  vec2 q=p.xy/unit, dx=dFdx(q), dy=dFdy(q);
  float row=q.y*${ROWS}+.42, plank=floor(row), f=fract(row), joint=(q.x+hash(vec2(plank,5.))*7.)/${LONG}, board=floor(joint), g=fract(joint);
  vec2 id=vec2(board,plank); float r=hash(id), r2=hash(id+41.), r3=hash(id+83.), r4=hash(id+127.);
  // which of the boards, and which way round it lies
  float pick=mod(plank*3.+board*5.+floor(r*2.),${BOARDS}.); vec2 turn=vec2(r2<.5?1.:-1.,r3<.5?1.:-1.), way=vec2(turn.x/${LONG},turn.y*${ROWS / BOARDS});
  vec2 uv=vec2(turn.x>0.?g:1.-g,(pick+clamp(turn.y>0.?f:1.-f,.006,.994))/${BOARDS}.), gx=dx*way, gy=dy*way;
  vec4 w=textureGrad(wood,uv,gx,gy);
  vec3 c=linear(w.rgb); float grey=dot(c,vec3(.3,.55,.15));
  c=mix(c,vec3(grey)*vec3(1.12,.98,.86),.25*r4); c*=mix(vec3(.66,.60,.56),vec3(1.22,1.14,1.04),r); // no two boards have quite the same colour
  // the gaps between boards, with worn, rounded edges
  vec2 d=vec2(min(g,1.-g)*${LONG},min(f,1.-f)/${ROWS}); float gap=min(d.x,d.y), a=length(vec2(length(dx),length(dy)))*.5, uneven=.0010+.0009*slow(q*vec2(9.,31.));
  float round_=(1.-smoothstep(uneven,.0085,gap)); vec2 lean=d.x<d.y?vec2(g<.5?-1.:1.,0.):vec2(0.,f<.5?-1.:1.);
  float slit=(1.-smoothstep(uneven-a*.5,uneven+a,gap))*clamp(uneven*3./a,0.,1.);
  vec3 n=normalize(vec3(lean*round_*round_*.60+vec2(r2-.5,r3-.5)*.030+vec2(0.,(f-.5)*.055-(w.a-.5)*.66*turn.y),1.));
  float dust=slow(q*3.1)*.5+slow(q*8.3)*.3+slow(q*vec2(31.,27.))*.2;
  c*=mix(1.,.62,round_*(.45+.55*slow(q*vec2(14.,22.)))); c=mix(c,c*.05,slit);
  c=mix(c,vec3(.36,.29,.23)*(.5+.5*grey*4.),.055*smoothstep(.45,.75,dust));
  vec2 gone=lost(p);
  // the sheet that already lies there: a thin shadow under its edge
  vec2 fall=-sun.xy/sun.z; float under=max(inside(p.xy-fall*raised*.7,raised*.55+1.),.0);
  gone.x=max(gone.x,under); gone.y=max(gone.y,inside(p.xy,unit*.011)*.55);
  float direct=max(dot(n,sun),0.)/sun.z*(1.-gone.x);
  vec3 light=KEY*direct*vec3(1.,.985,.95)+SKY*(1.-gone.y)*vec3(.92,.97,1.06)+vec3(.16,.115,.07)*gone.y*(1.-gone.y*.45); // the paper throws a little light back
  // a coat of old varnish: the lamp, a pale window behind the table, and the roll itself show in it
  vec3 v=normalize(eye-p), h=normalize(v+sun), away=reflect(-v,n); float nv=max(dot(n,v),0.), gloss=(.62+1.6*min(grey,.2))*(1.-slit)*(1.-.35*dust);
  float tight=mix(26.,60.,gloss*.7), lamp_=pow(max(dot(n,h),0.),tight)*(tight+2.)*.0105*(1.-gone.x);
  vec2 seen=vec2(away.x/max(away.y,.05)+.62,away.z/max(length(away.xy),.05)-.66); float window=exp(-seen.x*seen.x*5.2-seen.y*seen.y*3.4)*step(0.,away.y);
  vec2 ray=normalize(away.yz); float near=tube.x+skew*0.-p.y-skew*p.x/size.x*size.y, miss=abs(near*ray.y-tube.y*ray.x), blur=4.+.16*abs(near);
  float hit=(1.-smoothstep(tube.y-blur,tube.y+blur,miss))*smoothstep(-tube.y,tube.y*.4,near)*(1.-smoothstep(size.x*.5-blur,size.x*.5+blur,abs(p.x)))*tube.z;
  float fresnel=.045+.75*pow(1.-nv,4.5);
  vec3 mirror=mix(vec3(1.,.93,.80)*(window*.62+.045)*(1.-gone.y*.7),vec3(.40,.27,.16)*(.25+.55*exp(-max(near-tube.y,0.)/tube.y*1.3)),hit*(1.-.5*smoothstep(tube.y,tube.y*5.,near)));
  c=c*light+vec3(1.,.90,.74)*lamp_*gloss*.10+mirror*fresnel*gloss;
  c*=mix(1.,pool(p),.92);
  o=vec4(finish(c),1.);
}`;
export const COVER_VS = `#version 300 es
out vec2 t; void main(){ t=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(t*2.-1.,0.,1.); }`;
