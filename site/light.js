// One continuous shot. All phases turn an integer number of times per cycle.
const source = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform sampler2D tex;
float noise(vec2 p){
  vec2 a=floor(p),f=p-a;
  return texture2D(tex,(a+f*f*(3.-2.*f)+.5)/256.).r-.5;
}
float g(float x){return exp2(-x*x);}
float strand(float d,float px){
  float a=abs(d)/px;
  return .79*g(a*1.4)+.18*g(a*.38)+.08*g(a*.13);
}
// A sheet of anisotropic filaments. Strands move along the tangent to a fold.
// The fine reflections are sampled at screen resolution independently of the glow.
float silk(vec2 p,float phase,float sharpness){
  float weft=noise(vec2(p.x*19.+phase,p.y*13.));
  float w=p.y+.015*weft;
  float fine=noise(vec2(p.x*10.+phase,w*240.));
  float weave=noise(vec2(p.x*6.,w*61.+phase));
  float lines=noise(vec2(p.x*4.+phase,w*min(850.,size.y*.65)));
  return .25*weave+sharpness*(.17*lines+.28*fine);
}
float flash(vec2 p,float seed,float t,float px){
  float shine=0.;
  for(int i=0;i<5;i++){
    float a=float(i)-2.;
    float r=a+seed;
    float u=p.x*(9.+r*.19)+t;
    float wriggle=noise(vec2(u*2.,r));
    float d=p.y+.004*a+.008*wriggle+.0023*noise(vec2(u*7.,r))+.011*sin(u+r*.31);
    float light=clamp(.43+.94*noise(vec2(.74*u,r))+.26*wriggle,0.,1.);
    shine+=light*light*strand(d,px*(1.+.3*wriggle));
  }
  return shine;
}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  float aspect=size.x/size.y;
  float t=time;
  vec2 orbit=vec2(cos(t),sin(t));
  float x=(uv.x-.5)*min(aspect*.57,1.15)+mix(.474,.405,smoothstep(.7,1.65,aspect));
  float y=1.-uv.y;
  x+=.035*orbit.x-.019*sin(y*4.-2.*t);
  y+=.031*orbit.y;
  vec2 p=vec2(x,y);
  vec2 drift=vec2(.87*sin(t),.56*cos(2.*t));
  float px=max(.00054,1.12/size.y);
  float large=noise(p*vec2(5.,3.)+drift);
  float detail=noise(p*vec2(14.,9.)+2.*drift+large);
  float n=large+.31*detail+.095*noise(p*vec2(45.,17.)+3.*orbit+detail);
  float edge=x-.24+.094*(y-.43)+.028*orbit.x-.132*g((y+.27)*3.)+.024*n;
  float spread=clamp(1.-.57*y,0.,1.);
  float bend=x-.045*sin(t+.9)-.018*sin(7.4*y-t)+.047*n;
  float crest=.53*smoothstep(.429,.76,bend)-.028*sin(13.*x-2.+.77*orbit.x);
  float arc=y-crest*(1.-.66*y)+.05*n;
  float cage=g((x-.564+.067*orbit.y)*11.);
  arc+=.046*sin(x*31.+2.*t+arc*7.)*g((arc-.368)*7.)*cage;
  arc+=.034*sin(y*29.+2.*t+2.*large)*cage*g((y-.342)*10.);
  arc+=.013*sin(x*37.+large*8.+t)*g((x-.4)*8.);
  float f=arc-.016*detail+.004*noise(p*vec2(112.,27.)+orbit);
  float tip=x-.51-.065*orbit.y+.13*(y-.36);
  float knot=g(tip*8.)*g((arc-.378)*9.);
  
  vec2 tension=vec2(148.*x+2.*orbit.x,arc*47.+orbit.y);
  float fracture=noise(tension+vec2(large,6.*detail))+.53*noise(tension.yx*2.75+vec2(tip*98.,large));
  f+=knot*.014*fracture;
  float apron=y-.644-.093*sin((x-.56)*7.+.45*orbit.x)-.079*large-.021*detail-.025*g(tip*19.);
  float r=x+.205*arc-.65+.038*orbit.x+.04*n;
  float ridge=x-.77-.24*y+.05*sin(t)+.046*n;
  float inner=smoothstep(.0,.092,edge);
  vec3 indigo=vec3(.19,.226,.595);
  vec3 violet=vec3(.56,.504,.828);
  vec3 white=vec3(.92,.85,1.);
  vec3 col=vec3(.006,.006,.019);
  // Rear, right-hand arch and the deep pocket beneath its lip.
  float back=ridge+.035*sin(y*8.+t)+.02*detail;
  float wave=silk(vec2(y,back),orbit.x,.66);
  col+=indigo*.23*g((x-.22)*5.)*g((y-.39)*3.);
  col+=violet*g(back*8.)*g((y-.19)*4.)*(.53+.32*wave);
  col+=white*g((back+.033)*29.)*g((y-.19)*5.)*(.27+.25*wave);
  col+=indigo*g((back-.025)*16.)*g((y-.12)*5.)*.28;
  col+=violet*g((back+.11)*15.)*g((y-.21)*6.)*(.25+.15*wave);
  float skirt=silk(vec2(x,apron),orbit.x,.86);
  col+=indigo*(.24+.24*skirt)*g(apron*6.);
  col+=violet*(.15+skirt*.26)*g((apron-.12)*12.);
  col+=violet*(.21+skirt*.28)*g((apron+.015)*16.);
  col+=violet*(.084+skirt*.28)*g((apron-.21)*40.);
  float left=edge+.077-.018*detail;
  col+=indigo*g(left*11.)*g((y-.51)*3.)*.65;
  col+=violet*g(left*18.)*g((y-.53)*7.)*.5;
  col*=1.-.78*g((edge+.017)*32.);
  // The main reflective sheet. Preserve a strong edge and a darker core.
  float s=silk(vec2(x,arc+.017*detail+.002*fracture*knot),orbit.x*1.6,1.);
  float key=g((x-.405-.06*orbit.y)*5.3)*inner;
  float top=g((f-.155)*22.);
  float body=g((f-.347)*8.);
  float window=g((arc-.54)*11.);
  col+=key*vec3(.45,.324,.53)*(.32+.59*n+.35*s);
  col+=key*white*top*(.134+.23*s);
  col+=key*violet*body*(.32+.51*s+.26*n);
  col+=key*white*(.23+.34*s)*g((f-.405)*15.);
  col+=inner*g((edge-.049)*13.)*violet*(.36+.45*s)*g((y-.55)*3.3);
  col+=inner*white*(.36+.38*s)*g((edge-.014)*46.)*g((y-.64)*4.);
  col+=key*violet*(.54+.45*s)*g((arc-.69)*16.);
  col+=inner*violet*g((edge-.088)*14.)*g((y-.91)*5.)*(.52+.4*s);
  col+=white*(.54+.4*skirt)*g((r-.012)*46.)*g((y-.81)*7.);
  col+=violet*g(r*13.)*g((y-.85)*4.)*.38;
  col*=1.-.64*window*g((x-.45)*5.);
  col*=1.-.68*g((r-.05)*24.)*g((y-.615)*7.);
  col+=white*g((arc-.311)*65.)*key*(.21+.29*s);
  col+=violet*inner*.14*g((arc-.221)*23.);
  float band=g((f-.049)*88.)+g((f-.147)*165.)+.54*g((f-.34)*183.);
  col+=white*band*(.29+.47*s)*key;
  col+=white*knot*(.16+.24*s+.17*fracture);
  // Taut highlights and branching lines as the surface changes direction.
  float glare=flash(vec2(x,f-.052),3.,orbit.x,px)
    +flash(vec2(x,f-.151),1.,orbit.y,px)
    +flash(vec2(x,f-.32),.2,orbit.x,px)
    +flash(vec2(x,f-.386),4.,orbit.y,px);
  float wisp=flash(vec2(x,apron-.036),8.,orbit.y,.78*px);
  col+=white*glare*inner*(.72+.41*detail)*(.17+key*.68+.62*knot);
  col+=white*wisp*(.15+.33*g((x-.28)*8.));
  col+=white*strand(arc-.178,px*.67)*inner*(.28+.2*detail);
  col+=white*knot*max(0.,noise(vec2(x*412.+orbit.x,f*185.+orbit.y)))*.52;
  // The glancing edges of a second, tighter fold refract in a different direction.
  float twist=apron+.19-.113*g((x-.65-.036*orbit.y)*9.)+.016*detail;
  float streak=twist+.017*sin(23.*x+2.*t+6.*large);
  col+=white*(.32+.18*n)*g(twist*68.)*g((x-.63)*6.);
  col+=white*(.4+.43*n)*flash(vec2(x,streak-.03),12.,orbit.x,px*.65)*g((x-.625)*6.);
  col+=violet*g((twist+.013)*19.)*g((x-.55)*6.)*.24;
  float caustic=r+.04*sin(6.*y+1.6*n+t)+.016*detail-.144*g((y-.28)*6.);
  col+=violet*g(caustic*18.)*g((y-.72)*5.)*.21;
  col+=white*flash(vec2(y,caustic),2.,orbit.x,.67*px)*g((y-.81)*8.)*.45;
  float crests=x-.37+.129*y+.024*sin(19.*y+t+2.*large)+.02*n;
  col+=white*flash(vec2(y,crests),.67,orbit.y,.74*px)*g((y-.6)*5.)*.34;
  col+=violet*g(17.*crests)*g((y-.69)*5.)*.3;
  col+=white*g((edge-.069)*130.)*g((y-.815)*7.)*.18;
  col+=white*flash(vec2(x,apron+.15*large-.21),3.,orbit.y,px)*g((x-.67)*7.)*.26;
  col+=indigo*g((apron-.22)*10.)*g((x-.78)*6.)*.25;
  col+=indigo*.24*g((edge+.19)*11.)*g((y-.27)*3.);
  col+=white*.27*g((apron-.206)*32.)*g((x-.69)*6.);
  // Make the narrow silver caustics stand out against the dark fold.
  float split=arc-.30+.026*sin(x*26.+2.*t)+.023*detail+.014*fracture;
  float spark=g(split*155.)+.51*g((split+.017)*294.);
  col+=white*knot*spark*(.79+.56*s);
  col+=white*flash(vec2(x,arc-.054*detail-.31),7.,orbit.y,px*.71)*knot*.92;
  col*=.78+.33*n;
  col*=1.-.48*g((x-.714)*6.2)*g((y-.46)*4.);
  col+=white*g((f-.146)*255.)*inner*(.32+.68*s);
  col+=white*g((arc-.395+.011*sin(20.*x+time))*290.)*knot*(.68+.84*s);
  col+=indigo*g((apron+.106)*13.)*g((x-.19)*5.)*.24;
  col=max(col,vec3(.0));
  col=col/(1.+.3*col);
  col+=(texture2D(tex,gl_FragCoord.xy/256.).r-.5)*.022;
  gl_FragColor=vec4(col,1.);
}
`
export function light(canvas){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
  if (!gl) throw Error('WebGL unavailable')
  const program=gl.createProgram()
  function compile(kind,src){
    const s=gl.createShader(kind)
    gl.shaderSource(s,src); gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
    gl.attachShader(program,s); gl.deleteShader(s)
  }
  compile(gl.VERTEX_SHADER,'attribute vec2 pt;void main(){gl_Position=vec4(pt,0.,1.);}')
  compile(gl.FRAGMENT_SHADER,source)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const loc=gl.getAttribLocation(program,'pt')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  let seed=34932
  const noise=new Uint8Array(65536)
  for(let i=0;i<noise.length;i++) noise[i]=(seed=Math.imul(seed,1664525)+1013904223)>>>24
  gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,256,256,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,noise)
  const time=gl.getUniformLocation(program,'time'),size=gl.getUniformLocation(program,'size')
  const [maxWidth,maxHeight]=gl.getParameter(gl.MAX_VIEWPORT_DIMS)
  let lost=false, previous=0,elapsed=0,frame=0,inView=true, dirty=true
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const touch=matchMedia('(pointer:coarse)')
  const draw=now=>{
    frame=0
    if(lost || !inView || document.hidden || document.documentElement.classList.contains('showing') || reduced.matches) {previous=0;return}
    frame=requestAnimationFrame(draw)
    if(now-previous<32 && previous) return
    if(dirty){
      const w=canvas.clientWidth,h=canvas.clientHeight
      // Keep the same workload when a phone rotates or hides the Safari toolbar.
      // Limit only the animated background. Text and artwork stay at native scale.
      const phone=touch.matches && Math.min(w,h)<=720
      const budget=phone ? 2000000 : w<800?3500000:14800000
      const factor=Math.min(devicePixelRatio,phone?2:Infinity,Math.sqrt(budget/(w*h)),maxWidth/w,maxHeight/h)
      canvas.width=Math.round(w*factor);canvas.height=Math.round(h*factor)
      gl.viewport(0,0,canvas.width,canvas.height)
      gl.uniform2f(size,canvas.width,canvas.height)
      dirty=false
    }
    if(previous)elapsed+=Math.min(90,now-previous)
    previous=now
    gl.uniform1f(time,elapsed%32000/32000*2*Math.PI)
    gl.drawArrays(gl.TRIANGLES,0,3)
    canvas.style.visibility='visible'
  }
  const refresh=()=>{if(!frame)frame=requestAnimationFrame(draw)}
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{inView=e.isIntersecting;refresh()}).observe(canvas)
  addEventListener('resize',()=>{dirty=true;refresh()})
  document.addEventListener('visibilitychange',refresh)
  reduced.addEventListener?.('change',refresh)
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
  canvas.addEventListener("webglcontextlost",()=>{
    lost=true
    canvas.style.visibility='hidden'
    document.documentElement.classList.remove('live-light')
  })
  refresh()
}
